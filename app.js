(() => {
'use strict';
const $ = id => document.getElementById(id);
const make = (tag, cls, txt) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (txt != null) el.textContent = txt;
  return el;
};
const player = $('player');
const error = $('load-error');
const data = window.COURSE;
const minmax = (v, hi) => Math.min(Math.max(0, Number(v) || 0), hi);
const two = n => String(n).padStart(2, '0');
function time(seconds) {
  const n = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(n / 60) + ':' + two(n % 60);
}
const count = (n, label) => n + ' ' + label + (n === 1 ? '' : 's');
if (!Array.isArray(data?.chapters) || !data.chapters.length) {
  error.textContent = 'The lesson data could not load. Refresh the page to try again.';
  error.hidden = false;
  $('progress-open').disabled = true;
  return;
}
const chapters = data.chapters.map((ch, i) => ({
  ...ch, id: String(ch.id ?? i), duration: Number(ch.duration),
  cues: ch.cues || [],
  questions: (ch.questions || []).map(q => ({...q, chapter: i, time: Number(q.time), id: String(q.id), answer: Number(q.answer)}))
    .sort((a,b) => a.time - b.time)
}));
const questions = chapters.flatMap(ch => ch.questions);
const labMinutes = {q1:2,q2:4,q3:3,q4:4,q5:6,q6:4};
const canExplore = q => typeof window.mountLab === 'function' && !!labMinutes[q.id];
const activityTotal = questions.reduce((n,q) => n + (canExplore(q) ? labMinutes[q.id] : 0), 0);
const total = chapters.reduce((sum, ch) => sum + ch.duration, 0);
const version = String(data.version ?? '1');
const key = 'mat6310:lecture-01:' + version;
const emptyState = () => ({chapter: chapters[0].id, position: {}, watched: {}, answers: {}, later: {}, hints: {}, notes: [], pending: null});
let state = emptyState();
let persistent = true;
let lastWrite = 0;
function noStorage() {
  persistent = false;
  $('storage-copy').textContent = 'Saved for this tab only';
  $('progress-open').title = 'Storage unavailable. Export this session before closing the tab.';
}
try {
  const raw = localStorage.getItem(key);
  if (raw) state = {...state, ...JSON.parse(raw)};
  if (!Array.isArray(state.notes) || !['position','watched','answers','later','hints'].every(k => state[k] && typeof state[k] === 'object')) {
    state = emptyState();
  }
} catch { noStorage(); }
function save(force = true) {
  if (!persistent || (!force && Date.now() - lastWrite < 1700)) return;
  try {
    localStorage.setItem(key, JSON.stringify(state));
    lastWrite = Date.now();
  } catch {
    noStorage();
    notify('Progress is available in this tab only. Export your record before leaving.');
  }
}
let toastTimer;
function notify(msg, undo) {
  const toast = $('toast');
  clearTimeout(toastTimer);
  toast.textContent = msg;
  if (undo) {
    const btn = make('button', '', 'Undo');
    btn.type = 'button';
    btn.onclick = () => { undo(); toast.hidden = true; };
    toast.append(btn);
  }
  toast.hidden = false;
  toastTimer = setTimeout(() => toast.hidden = true, undo ? 6800 : 3400);
}
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
// Original line drawings for the five mathematical objects.
const diagrams = [
  '<path d="M7 8h34M24 8v31M10 28a17 17 0 0 0 28 0" stroke-dasharray="2 3"/><path d="M15 8h18M24 8l12 20"/><circle cx="36" cy="28" r="4.8" fill="#e6ad69" stroke="none"/><path d="M24 8 12 28" opacity=".5"/><circle cx="12" cy="28" r="3.8" opacity=".5"/><circle cx="24" cy="8" r="2" fill="currentColor"/>',
  '<g transform="rotate(23 24 24)"><circle cx="24" cy="24" r="17"/><ellipse cx="24" cy="24" rx="8.7" ry="17" opacity=".6"/><path d="M8 23q16 8 32 0M11 14q13 6 26 0M11 33q13 6 26 0M18 26.2l8 .4-2.4-2.1M26 26.6l-3 2.2"/><g fill="#d99244" stroke="none"><circle cx="24" cy="7" r="2.4"/><circle cx="24" cy="41" r="2.4"/></g></g>',
  '<circle cx="24" cy="24" r="17"/><path d="M13 26a11 11 0 0 1 16-12l-1-4m1 4-4 1M35 22a11 11 0 0 1-16 12l1 4m-1-4 4-1"/><circle cx="24" cy="24" r="3" fill="currentColor" stroke="none"/>',
  '<g transform="rotate(-27 24 24)"><ellipse cx="24" cy="24" rx="20" ry="12.5"/><ellipse cx="24" cy="24" rx="10" ry="4.6"/><path d="M5 21c2 13 36 13 38 0M6 26c2-12 34-12 36 0M23 12q-10 4-3 8M30 12q-10 3-2 8M13 14q-5 6 2 9M14 25q-7 4-1 10M22 29q-7 4-2 7M32 27q-8 6-2 9M34 22q7-4 5-6" opacity=".65"/></g>',
  '<circle cx="24" cy="24" r="16.5"/><g transform="rotate(-33 24 24)"><ellipse cx="24" cy="24" rx="16.5" ry="6.2" stroke-dasharray="2.2 2.3"/><path d="M7.5 24h33"/><circle cx="7.5" cy="24" r="3" fill="currentColor"/><circle cx="40.5" cy="24" r="3" fill="#cd8541" stroke="none"/></g>'
];
const art = i => '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' + diagrams[i % diagrams.length] + '</svg>';
const indexOfId = id => Math.max(0, chapters.findIndex(c => c.id === id));
let index = indexOfId(state.chapter);
let chapter = chapters[index];
let pending = null;
let playing = false;
let cursor = 0;
let sample = null;
let scheduled = null;
let activeQuiz = null;
let requestId = 0;
let activeTab = 'chapters';
let viewPin = null;
let focusedCue = -1;
let follow = true;
const listItems = [];
const getPosition = () => minmax(pending?.at ?? player.currentTime, chapter.duration);
const attempted = q => !!state.answers[q.id];
const unresolved = q => !attempted(q) && !state.later[q.id];
const firstCorrect = q => state.answers[q.id]?.first === q.answer;
const correct = q => !!state.answers[q.id]?.correct;
const finished = ch => viewed(ch) >= ch.duration * .97;
const viewed = ch => Math.min(ch.duration, (state.watched[ch.id] || []).reduce((s, pair) => s + pair[1] - pair[0], 0));
const watched = () => chapters.reduce((s, ch) => s + viewed(ch), 0);
// Keep disjoint playback intervals. Scrubbing forward never counts as watching.
function rememberRange(start, end) {
  if (end <= start || end - start > 5) return;
  const ranges = state.watched[chapter.id] ||= [];
  let a = 0;
  while (a < ranges.length && ranges[a][1] < start - .05) a++;
  let b = a;
  while (b < ranges.length && ranges[b][0] <= end + .05) {
    start = Math.min(start, ranges[b][0]);
    end = Math.max(end, ranges[b][1]);
    b++;
  }
  ranges.splice(a, b-a, [start,end]);
}
function tally() {
  const pct = Math.min(100, Math.floor(100 * watched() / total + .08));
  $('watch-stat').textContent = pct + '% watched';
  $('watch-ring').setAttribute('stroke-dasharray', pct + ' 100');
  listItems.forEach((row,i) => {
    const ch = chapters[i], on = i === index;
    const pct = Math.min(100, viewed(ch) / ch.duration * 100);
    if (on) row.button.setAttribute('aria-current', 'step');
    else row.button.removeAttribute('aria-current');
    row.bar.hidden = pct < .1 || pct > 97;
    row.fill.style.width = pct + '%';
    const status = on ? (player.paused ? 'play' : 'pause') : finished(ch) ? 'check' : '';
    if (row.badge.dataset.status !== status) {
      row.badge.dataset.status = status;
      row.badge.hidden = !status;
      row.badge.className = on ? 'chapter-now' : 'chapter-check';
      row.badge.innerHTML = icon(status || 'check');
      row.button.title = (status === 'pause' ? 'Pause ' : 'Play ') + ch.title;
    }
  });
}
function buildChapters() {
  chapters.forEach((ch,i) => {
    const button = make('button','chapter');
    button.type = 'button';
    const artBox = make('span','chapter-img');
    artBox.innerHTML = art(i);
    const copy = make('span','chapter-copy');
    const details = make('small', '', time(Math.round(ch.duration)) + (ch.questions.length ? ' · ' + count(ch.questions.length, 'checkpoint') : ''));
    const bar = make('span','mini-progress'), fill = make('span'), badge = make('span');
    bar.hidden = true; bar.append(fill);
    copy.append(make('strong', '', ch.title), details, bar);
    button.append(artBox,copy,badge);
    button.onclick = () => {
      if (index === i) {
        if (player.paused) play();
        else player.pause();
      } else loadChapter(i, resumeAt(ch), true);
      showPlayer();
    };
    $('chapter-list').append(button);
    listItems.push({button, bar, fill, badge});
  });
}
function showPlayer() {
  const rect = $('theatre').getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > innerHeight) $('theatre').scrollIntoView({block: 'start'});
}
function setTab(name, focus = false) {
  activeTab = name;
  for (const panel of ['chapters', 'practice', 'notes']) {
    const on = panel === name, tab = $('tab-'+panel);
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    $(panel).hidden = !on;
    if (on && focus) tab.focus();
  }
  if (name === 'practice') showPractice();
  if (name === 'notes') {
    if (!$('note-body').value.trim()) pinNow();
    showNotes();
  }
}
const panels = ['chapters','practice','notes'];
panels.forEach((name, i) => {
  const tab = $('tab-' + name);
  tab.onclick = () => setTab(name);
  tab.onkeydown = event => {
    const idx = {ArrowLeft:(i+2)%3, ArrowRight:(i+1)%3, Home:0, End:2}[event.key];
    if (idx != null) { event.preventDefault(); setTab(panels[idx], true); }
  };
});
function showPractice() {
  const n = questions.filter(attempted).length;
  $('score').textContent = n + ' of ' + questions.length + ' answered';
  $('first-score').textContent = n ? questions.filter(firstCorrect).length + ' correct on the first try · ' + questions.filter(correct).length + ' correct so far' : 'Choose a question to practice at any time.';
  const list = $('practice-list');
  list.replaceChildren();
  for (const q of questions) {
    const btn = make('button','practice-item'), meta = make('span','practice-sub');
    btn.type = 'button';
    const latestCorrect = state.answers[q.id]?.last === q.answer;
    const status = latestCorrect ? 'Correct' : attempted(q) ? 'Try again' : state.later[q.id] ? 'Saved for later' : 'Practice';
    meta.append(make('span','','Ch. '+(q.chapter+1)+' · '+time(q.time)),make('span',latestCorrect?'correct':attempted(q)?'retry':'',status));
    btn.append(meta,make('span','prompt',q.prompt));
    btn.onclick = () => present(q, {manual:true, resume:!player.paused});
    const row = make('div','practice-row');
    row.append(btn);
    if (attempted(q) && canExplore(q)) {
      const explore = make('button','text-btn','Explore · '+labMinutes[q.id]+' min');
      explore.type = 'button';
      explore.setAttribute('aria-haspopup','dialog');
      explore.onclick = () => openLab(q);
      row.append(explore);
    }
    list.append(row);
  }
}
let checkAt = null;
function updateStrip() {
  const q = chapter.questions.find(item => unresolved(item) && item.time >= cursor - .15);
  if (checkAt === q && $('ahead-label').textContent) return;
  checkAt = q;
  $('ahead-label').textContent = q ? 'Next checkpoint at '+time(q.time) : chapter.questions.length ? 'Review the checkpoints in this lecture.' : 'Practice questions are available as you watch.';
  $('check-open').textContent = q ? 'Practice now' : 'View practice';
}
$('check-open').onclick = () => {
  if (checkAt) present(checkAt,{manual:true,resume:!player.paused});
  else {
    setTab('practice', true);
    if ($('practice').getBoundingClientRect().top > innerHeight - 120) $('tab-practice').scrollIntoView({block:'start'});
  }
};
function clearSchedule() {
  clearTimeout(scheduled);
  scheduled = null;
}
function schedule() {
  clearSchedule();
  if (pending || activeQuiz || !playing || player.paused || player.seeking || player.ended) return;
  const next = chapter.questions.find(q => unresolved(q) && q.time >= cursor - .04);
  if (next) {
    const delay = (next.time - player.currentTime) / Math.max(.1, player.playbackRate);
    scheduled = setTimeout(() => { tick(); schedule(); }, Math.max(36, Math.ceil(delay * 1000)));
  }
}
function play() {
  if (activeQuiz || $('records').open || $('lab-dialog').open) return;
  const id = requestId;
  const p = player.play();
  if (p) p.catch(e => {
    if (id !== requestId || e.name === 'AbortError' || activeQuiz) return;
    if (e.name === 'NotAllowedError') $('play-intro').hidden = false;
    else if (player.error) mediaError();
  });
}
function resumeAt(ch) {
  const t = minmax(state.position[ch.id], ch.duration);
  return t > ch.duration - .25 ? 0 : t;
}
function storePosition(force = true) {
  const t = activeQuiz && !activeQuiz.manual ? activeQuiz.q.time : getPosition();
  state.position[chapter.id] = t;
  state.chapter = chapter.id;
  save(force);
}
function mediaError() {
  $('play-intro').hidden = true;
  $('video-problem').hidden = false;
  clearSchedule();
}
function loadChapter(i, start = 0, autoplay = false) {
  clearSchedule();
  if (player.getAttribute('src') && !player.error) storePosition();
  const oldRate = player.playbackRate;
  player.pause();
  requestId++;
  playing = false;
  sample = null;
  index = i;
  chapter = chapters[i];
  const at = minmax(start, Math.max(0, chapter.duration - .05));
  cursor = at;
  pending = {at, autoplay};
  state.chapter = chapter.id;
  state.position[chapter.id] = at;
  save();
  player.poster = chapter.poster || '';
  player.setAttribute('aria-label',chapter.title+' · Chinese and English subtitles · Synthetic English narration by Andrew');
  player.src = chapter.src + (location.protocol === 'https:' ? '?cc=zh-en-1' : '');
  player.defaultPlaybackRate = oldRate;
  player.playbackRate = oldRate;
  $('play-intro').hidden = autoplay;
  $('play-intro').setAttribute('aria-label',at > 0 ? 'Resume chapter at '+time(at) : 'Play '+chapter.title);
  $('video-problem').hidden = true;
  $('chapter-label').textContent = 'Chapter '+two(i+1)+' / '+two(chapters.length);
  $('current-title').textContent = chapter.title;
  $('field-note').hidden = i !== 1;
  $('height-note').hidden = i !== 3;
  $('search').value = '';
  focusedCue = -1;
  follow = true;
  buildTranscript();
  checkAt = null;
  updateStrip();
  tally();
  if (activeTab === 'notes' && !$('note-body').value.trim()) pinNow();
  player.load();
  if (autoplay) play();
}
function jump(i, t, autoplay = true) {
  if (i !== index || player.error) loadChapter(i, t, autoplay);
  else {
    const dest = minmax(t, Math.max(0, chapter.duration-.05));
    if (pending) pending.at = dest;
    else player.currentTime = dest;
    sample = null;
    if (autoplay) play();
  }
}
function tick() {
  if (pending || activeQuiz || player.seeking || !player.readyState) return;
  const t = getPosition();
  const reached = chapter.questions.find(q => unresolved(q) && q.time >= cursor - .04 && q.time <= t + .012);
  if (reached) {
    if (sample != null && playing) rememberRange(sample,reached.time);
    present(reached, {manual:false, resume:playing || !player.paused || player.ended, target:t > reached.time+.55 ? t : null});
    return;
  }
  if (sample != null && playing) rememberRange(sample,t);
  sample = playing ? t : null;
  cursor = t;
  storePosition(false);
  updateStrip();
  tally();
  syncCue();
}
player.addEventListener('loadedmetadata', () => {
  if (!pending || !player.readyState) return;
  const start = pending.at;
  pending = null;
  if (start > .05) player.currentTime = Math.min(start, player.duration - .01);
  const unfinished = chapter.questions.find(q => state.pending === q.id && unresolved(q));
  if (unfinished && !$('lab-dialog').open) present(unfinished,{manual:false,resume:true,target:null});
  else {
    schedule();
    syncCue();
  }
});
player.addEventListener('play', () => {
  if (activeQuiz || $('records').open || $('lab-dialog').open) { player.pause(); return; }
  $('play-intro').hidden = true;
  $('video-problem').hidden = true;
  if (player.currentTime < cursor && !pending && !player.seeking) cursor = getPosition();
  playing = true;
  sample = getPosition();
  tick();
  schedule();
});
player.addEventListener('pause', () => {
  playing = false;
  clearSchedule();
  sample = null;
  if (!pending) { storePosition(); tally(); }
});
player.addEventListener('playing', () => { playing = true; schedule(); });
player.addEventListener('ratechange', schedule);
player.addEventListener('timeupdate', tick);
player.addEventListener('seeking', () => { sample = null; clearSchedule(); });
player.addEventListener('seeked', () => {
  sample = null;
  if (pending || activeQuiz) return;
  tick();
  schedule();
});
player.addEventListener('ended', () => {
  if (activeQuiz || pending || !player.ended) return;
  tick();
  if (activeQuiz) return;
  if (index + 1 < chapters.length) loadChapter(index+1, 0, true);
  else {
    setTab('practice');
    notify('End of lecture. Review your answers in Practice.');
  }
});
player.addEventListener('error', () => {if (player.error) mediaError();});
$('play-intro').onclick = play;
$('video-retry').onclick = () => loadChapter(index, getPosition(), true);
window.addEventListener('pagehide', () => storePosition());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) storePosition();
  else { tick(); schedule(); }
});
function present(q, options) {
  if (activeQuiz) return;
  activeQuiz = {q, ...options};
  player.pause();
  clearSchedule();
  sample = null;
  if (!options.manual) {
    state.pending = q.id;
    cursor = q.time;
    if (Math.abs(player.currentTime - q.time) > .025 && player.readyState) player.currentTime = q.time;
    storePosition();
  }
  if (document.fullscreenElement === player) document.exitFullscreen().catch(() => {});
  if (player.webkitDisplayingFullscreen) { try {player.webkitExitFullscreen();} catch {} }
  if (document.pictureInPictureElement === player) document.exitPictureInPicture().catch(() => {});
  $('question-number').textContent = 'Checkpoint ' + (questions.indexOf(q)+1) + ' of ' + questions.length;
  $('quiz-section').textContent = chapters[q.chapter].title + '  ·  ' + time(q.time);
  $('question').textContent = q.prompt;
  renderAnswers();
  $('quiz').showModal();
}
function renderAnswers(retry = false) {
  const {q,manual} = activeQuiz;
  const done = !retry && attempted(q);
  $('answers').replaceChildren();
  q.options.forEach((text,i) => {
    const label = make('label','option');
    const input = make('input');
    input.type = 'radio';
    input.value = String(i);
    input.name = 'answer';
    input.checked = done && state.answers[q.id].last === i;
    input.addEventListener('change',() => $('submit-answer').disabled = false);
    const letter = make('span','letter',String.fromCharCode(65+i));
    letter.setAttribute('aria-hidden','true');
    label.append(input,letter,make('span','',text));
    $('answers').append(label);
  });
  $('feedback').hidden = true;
  $('quiz-explore').hidden = true;
  $('hint').hidden = true;
  $('hint-toggle').hidden = !q.hint;
  $('hint-toggle').setAttribute('aria-expanded','false');
  $('hint-toggle').querySelector('span').textContent = 'Show hint';
  $('hint').textContent = q.hint || '';
  $('quiz-later').textContent = manual ? 'Close' : 'Save for later';
  $('quiz-later').hidden = false;
  $('quiz-retry').hidden = true;
  $('quiz-continue').hidden = true;
  $('submit-answer').hidden = false;
  $('submit-answer').disabled = true;
  if (done) showAnswer(state.answers[q.id].last);
  if (retry) $('answers').querySelector('input')?.focus();
}
function showAnswer(selection) {
  const {q,resume,manual} = activeQuiz;
  const good = q.answer === selection, result = state.answers[q.id];
  $('answers').querySelectorAll('input').forEach((el,i) => {
    el.disabled = true;
    el.parentElement.classList.toggle('wrong', i===selection && !good);
  });
  $('hint-toggle').hidden = true;
  $('hint').hidden = true;
  $('feedback').hidden = false;
  $('quiz-explore').hidden = !canExplore(q);
  $('quiz-explore').textContent = 'Try the experiment · '+labMinutes[q.id]+' min';
  $('feedback').classList.toggle('miss',!good);
  $('result-label').textContent = good ? 'That’s right.' : 'Not quite.';
  $('result-text').textContent = (Array.isArray(q.feedback) ? q.feedback[selection] : q.feedback) || (good ? 'You can continue to the next part.' : 'Try another answer or revisit the chapter.');
  $('attempt-copy').textContent = 'First choice: ' + String.fromCharCode(65+result.first) + (result.firstWithHint ? ' (with hint)' : '') + '  ·  ' + count(result.attempts,'attempt');
  $('submit-answer').hidden = true;
  $('quiz-later').hidden = true;
  $('quiz-retry').hidden = good && !manual;
  $('quiz-retry').textContent = good ? 'Practice again' : 'Try again';
  $('quiz-continue').hidden = false;
  $('quiz-continue').textContent = resume ? 'Continue lecture' : 'Done';
}
$('quiz-form').onsubmit = event => {
  event.preventDefault();
  const selected = $('answers').querySelector('input:checked:not(:disabled)');
  if (!selected || !activeQuiz) return;
  const i = Number(selected.value), {q} = activeQuiz;
  const previous = state.answers[q.id];
  state.answers[q.id] = {
    first:previous?.first ?? i, firstWithHint:previous?.firstWithHint ?? !!state.hints[q.id],
    last:i, attempts:(previous?.attempts || 0)+1, correct:!!previous?.correct || i === q.answer
  };
  delete state.later[q.id];
  state.pending = null;
  save();
  showAnswer(i);
  (q.answer === i ? $('quiz-continue') : $('quiz-retry')).focus();
  if (activeTab === 'practice') showPractice();
  updateStrip();
};
$('hint-toggle').onclick = () => {
  const visible = $('hint').hidden;
  if (visible) { state.hints[activeQuiz.q.id] = true; save(); }
  $('hint').hidden = !visible;
  $('hint-toggle').setAttribute('aria-expanded',String(visible));
  $('hint-toggle').querySelector('span').textContent = visible ? 'Hide hint' : 'Show hint';
};
function finishQuiz(goOn) {
  const ctx = activeQuiz;
  if (!ctx) return;
  const {q,manual,resume,target} = ctx;
  if (!manual && !attempted(q)) state.later[q.id] = true;
  state.pending = null;
  save();
  activeQuiz = null;
  $('quiz').close();
  if (activeTab === 'practice') showPractice();
  updateStrip();
  if (goOn && target != null && target > cursor + .5) player.currentTime = target;
  if (goOn && resume) {
    if (player.ended && index + 1 < chapters.length) loadChapter(index+1,0,true);
    else if (!player.ended) play();
  }
}
$('dismiss-quiz').onclick = () => finishQuiz(false);
$('quiz').oncancel = event => { event.preventDefault(); finishQuiz(false); };
$('quiz-later').onclick = () => finishQuiz(!activeQuiz.manual);
$('quiz-continue').onclick = () => finishQuiz(true);
$('quiz-retry').onclick = () => renderAnswers(true);
let resumeAfterLab = false;
let unmountLab;
function openLab(q) {
  if (!canExplore(q) || $('lab-dialog').open) return;
  resumeAfterLab = !player.paused && !activeQuiz;
  player.pause();
  $('lab-label').textContent = 'Checkpoint '+(questions.indexOf(q)+1)+' · Suggested time '+labMinutes[q.id]+' min';
  $('lab-back').textContent = activeQuiz ? 'Back to feedback' : 'Back to practice';
  $('lab-dialog').showModal();
  $('lab-dialog').scrollTop = 0;
  const mount = $('lab-mount');
  mount.replaceChildren();
  try { unmountLab = window.mountLab(mount, q.id); }
  catch (error) {
    console.error(error);
    mount.textContent = 'The experiment could not load. Close this window to return to the lesson.';
  }
}
$('quiz-explore').onclick = () => openLab(activeQuiz.q);
$('lab-back').onclick = $('lab-close').onclick = () => $('lab-dialog').close();
$('lab-dialog').onclose = () => {
  if (typeof unmountLab === 'function') unmountLab();
  unmountLab = null;
  $('lab-mount').replaceChildren();
  if (resumeAfterLab) play();
};
function pinNow() {
  viewPin = {chapterId:chapter.id, time: getPosition()};
  $('note-place').textContent = 'Chapter '+(index+1)+' · '+time(viewPin.time);
}
$('add-note').onclick = () => {
  player.pause();
  setTab('notes');
  if (!$('note-body').value.trim()) pinNow();
  $('note-body').focus();
};
$('update-pin').onclick = pinNow;
$('note-body').oninput = () => {
  $('save-note').disabled = !$('note-body').value.trim();
  if (!$('note-body').value.trim()) pinNow();
};
$('note-body').onfocus = () => {
  if (!$('note-body').value.trim()) pinNow();
};
$('note-form').onsubmit = event => {
  event.preventDefault();
  const text = $('note-body').value.trim();
  if (!text) return;
  state.notes.unshift({...viewPin, text, date:new Date().toISOString()});
  $('note-body').value = '';
  $('save-note').disabled = true;
  save();
  pinNow();
  showNotes();
  notify(persistent ? 'Note saved on this device.' : 'Note saved for this session.');
};
function showNotes() {
  const list = $('note-list');
  list.replaceChildren();
  $('export-notes').disabled = !state.notes.length;
  if (!state.notes.length) {
    list.append(make('p','empty','Your notes stay in this browser. Select a saved timestamp to return to that moment.'));
    return;
  }
  state.notes.forEach((n,indexInNotes) => {
    const row = make('article','saved-note'), top = make('header');
    const i = indexOfId(n.chapterId);
    const marker = make('button','text-btn', 'Ch. '+(i+1)+' · '+time(n.time)+'   '+chapters[i].title);
    marker.type = 'button';
    marker.onclick = () => { jump(i,n.time); showPlayer(); };
    const del = make('button','icon-btn delete-note');
    del.type = 'button';
    del.setAttribute('aria-label','Delete note at ' + time(n.time) + ' in chapter ' + (i+1));
    del.innerHTML = icon('trash');
    del.onclick = () => {
      state.notes = state.notes.filter(item => item !== n);
      save();
      showNotes();
      notify('Note removed.', () => { state.notes.splice(indexInNotes,0,n); save(); showNotes(); });
    };
    top.append(marker,del);
    row.append(top,make('p','',n.text));
    list.append(row);
  });
}
function download(name, type, content) {
  const link = make('a');
  const url = URL.createObjectURL(new Blob([content], {type}));
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1500);
}
$('export-notes').onclick = () => {
  const lines = ['MAT6310 · What Shape Forces','Lecture 01 · My notes',''];
  const notes = state.notes.slice().sort((a,b) => indexOfId(a.chapterId)-indexOfId(b.chapterId) || a.time-b.time);
  notes.forEach(n => {
    const i = indexOfId(n.chapterId);
    lines.push('Chapter '+ (i+1) +' · '+chapters[i].title+' · '+time(n.time), n.text, '');
  });
  download('MAT6310-lecture-01-notes.txt','text/plain;charset=utf-8','\ufeff'+lines.join('\n'));
};
function syncCue(force = false) {
  if ($('transcript').hidden) return;
  const list = $('cue-list'), cues = chapter.cues, sec = getPosition();
  const current = cues.findIndex(c => sec >= c.start && sec < c.end);
  if (current === focusedCue && !force) return;
  const old = list.querySelector('[aria-current]');
  if (old) old.removeAttribute('aria-current');
  focusedCue = current;
  if (current < 0) return;
  const btn = list.querySelector('[data-cue="'+current+'"]');
  if (!btn) return;
  btn.setAttribute('aria-current','time');
  if (follow && !$('search').value) {
    const row = btn.getBoundingClientRect(), bounds = list.getBoundingClientRect();
    if (row.top < bounds.top || row.bottom > bounds.bottom || force) list.scrollTop += row.top - bounds.top - list.clientHeight*.26;
  }
}
function buildTranscript() {
  const query = $('search').value.replace(/\s+/g,' ').toLowerCase().trim();
  const list = $('cue-list');
  list.replaceChildren();
  chapter.cues.forEach((cue,i) => {
    const en = String(cue.text ?? '').replace(/\s+/g,' ').trim();
    const zh = String(cue.zh ?? '').replace(/\s+/g,' ').trim();
    if (query && !en.toLowerCase().includes(query) && !zh.toLowerCase().includes(query)) return;
    const btn = make('button','cue');
    btn.type = 'button';
    btn.dataset.cue = i;
    const lines = make('span','cue-lines');
    if (zh) {
      const translation = make('span','cue-zh',zh);
      translation.lang = 'zh-Hans';
      lines.append(translation);
    }
    lines.append(make('span','cue-en',en));
    btn.append(make('time','',time(cue.start)),lines);
    btn.onclick = () => { jump(index,cue.start); showPlayer(); };
    list.append(btn);
  });
  if (!list.children.length) list.append(make('p','empty',query ? 'No matching lines in this chapter.' : 'No transcript for this chapter.'));
  list.scrollTop = 0;
  syncCue(true);
}
$('script-toggle').onclick = () => {
  const open = $('transcript').hidden;
  $('transcript').hidden = !open;
  $('script-toggle').setAttribute('aria-expanded',String(open));
  if (open) {
    syncCue(true);
    if ($('transcript').getBoundingClientRect().top > innerHeight-120) $('transcript').scrollIntoView({block:'nearest'});
  }
};
$('search').oninput = buildTranscript;
$('follow').onclick = () => { $('search').value = ''; follow = true; buildTranscript(); };
for (const ev of ['wheel','touchstart','pointerdown','keydown']) {
  $('cue-list').addEventListener(ev,() => follow = false,{passive:true});
}
let wasPlaying = false;
function toggleReset(show) {
  $('reset-prompt').hidden = !show;
  $('record-actions').hidden = show;
  $('clear-notes').checked = false;
  if (show) $('reset-cancel').focus();
}
$('progress-open').onclick = () => {
  wasPlaying = !player.paused;
  player.pause();
  toggleReset(false);
  $('save-summary').textContent = persistent ?
    'This course saves progress and notes in this browser only. They are not shared with your instructor. Export a copy before clearing site data.' :
    'Browser storage is unavailable. Export a copy while this tab is open.';
  const metrics = $('metrics');
  metrics.replaceChildren();
  for (const [name,number] of [
    ['Video watched',time(watched())+' / '+time(Math.round(total))],
    ['Checkpoints attempted',questions.filter(attempted).length+' / '+questions.length],
    ['Correct on the first try',questions.some(attempted) ? questions.filter(firstCorrect).length+' / '+questions.filter(attempted).length : '—'],
    ['First attempts with a hint',questions.filter(q => state.answers[q.id]?.firstWithHint).length],
    ['Correct after any attempt',questions.filter(correct).length+' / '+questions.length],
    ['Notes',state.notes.length]
  ]) {
    const metric = make('div', 'metric');
    metric.append(make('span','',name),make('b','',number));
    metrics.append(metric);
  }
  $('records').showModal();
};
$('records-close').onclick = () => $('records').close();
$('records').onclose = () => { if (wasPlaying) play(); };
$('reset-init').onclick = () => toggleReset(true);
$('reset-cancel').onclick = () => toggleReset(false);
$('reset-do').onclick = () => {
  wasPlaying = false;
  const keep = !$('clear-notes').checked;
  const notes = keep ? state.notes : [];
  state = {...emptyState(),notes};
  clearTimeout(toastTimer);
  $('toast').hidden = true;
  if (!keep) { $('note-body').value=''; $('save-note').disabled=true; }
  $('records').close();
  // Avoid writing the previous chapter's position over the fresh record.
  player.removeAttribute('src');
  loadChapter(0,0,false);
  setTab('chapters');
  save();
  notify(keep ? 'Progress reset. Your notes were kept.' : 'Progress and notes cleared.');
};
$('export-results').onclick = () => {
  const report = {
    course:'MAT6310',lecture:'What Shape Forces',version,exportedAt:new Date().toISOString(),
    chapters:chapters.map(ch => ({
      id:ch.id,title:ch.title,seconds:ch.duration,watchedSeconds:Math.round(viewed(ch)*10)/10,
      lastPosition:state.position[ch.id] || 0,
      checkpoints:ch.questions.map(q => {
        const result = state.answers[q.id];
        return {
          id:q.id,time:q.time,prompt:q.prompt,
          firstAnswer:result ? q.options[result.first] : null,
          firstCorrect:result ? firstCorrect(q) : null,
          firstWithHint:result ? result.firstWithHint : null,
          latestAnswer:result ? q.options[result.last] : null,
          correctAtLeastOnce:correct(q), attempts:result?.attempts || 0, savedForLater:!!state.later[q.id]
        };
      })
    })), notes:state.notes
  };
  download('MAT6310-lecture-01-record.json','application/json',JSON.stringify(report,null,2));
};
$('runtime').textContent = time(Math.round(total))+' video';
$('check-count').textContent = count(questions.length,'checkpoint');
$('activity-count').hidden = !activityTotal;
$('activity-count').textContent = '~'+activityTotal+' min of activities';
$('classroom').hidden = false;
buildChapters();
loadChapter(index,resumeAt(chapter));
// Direct faculty preview. Keep the viewer's original position and answers intact.
function previewTorus() {
  if (location.hash !== '#torus' || activeQuiz || $('records').open || $('lab-dialog').open) return;
  const q = questions.find(item => item.id === 'q5');
  if (q && canExplore(q)) {
    setTab('practice');
    openLab(q);
  }
}
window.addEventListener('hashchange',previewTorus);
previewTorus();
})();

(() => {
  'use strict';

  // All drawings use orthographic projections and a fixed 254 × 198 view box.
  const {sin, cos, sqrt, PI, abs, hypot, acos, atan2} = Math;
  const rad = x => x * PI / 180, num = x => +x.toFixed(3);
  const x0 = 127, y0 = 99, R = 79;
  const aqua = '#6cefd4', ice = '#eafbf9', gold = '#ffca77', sky = '#83b7f2';
  const grid = '#427284', faint = '#32576d', fill = '#154455', navy = '#0b2335';
  const N = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const point = (x,y) => num(x)+','+num(y);
  const line = (x,y,u,v,k=grid,w=1,dash='') =>
    `<line x1="${num(x)}" y1="${num(y)}" x2="${num(u)}" y2="${num(v)}" stroke="${k}" stroke-width="${w}" ${dash ? 'stroke-dasharray="'+dash+'"' : ''}/>`;
  const dot = (x,y,r,k,stroke='none',w=1.4) =>
    `<circle cx="${num(x)}" cy="${num(y)}" r="${r}" fill="${k}" stroke="${stroke}" stroke-width="${w}"/>`;
  const oval = (x,y,rx,ry,k=grid,w=.95) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${k}" stroke-width="${w}"/>`;
  const label = (x,y,s,k=ice,z=17) =>
    `<text x="${num(x)}" y="${num(y)}" font-family="Georgia,serif" font-style="italic" text-anchor="middle" dominant-baseline="middle" font-size="${z}" fill="${k}" stroke="${navy}" stroke-width="2" paint-order="stroke">${s}</text>`;
  const path = (d,stroke=grid,w=1,f='none') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function arrow(x,y,u,v,k=aqua,w=2,tip=6){
    const a = atan2(v-y,u-x);
    const t = Math.min(tip,hypot(u-x,v-y)*.55);
    if(t<.6) return '';
    return line(x,y,u-t*.5*cos(a),v-t*.5*sin(a),k,w)+
      path('M'+point(u,v)+[a-.5,a+.5].map(b=>'L'+point(u-t*cos(b),v-t*sin(b))).join('')+'Z',k,.4,k);
  }
  function globe(x=x0,y=y0,r=R) {
    return dot(x,y,r,fill,sky,1.3)+N(3,i=>oval(x,y,r*(.26+.24*i),r,grid,.78))+
      N(5,i=>{const b=(i-2)*.375;return oval(x,y+b*r,r*sqrt(1-b*b),r*.128*sqrt(1-b*b),grid,.78);})+
      line(x,y-r,x,y+r,grid,.85)+dot(x,y,r,'none','#83cbd2',1.3);
  }
  function gridDisk(){
    return dot(x0,y0,R,fill)+N(7,i=>{
      const a=(i-3)*.24*R, d=sqrt(R*R-a*a);
      return line(x0+a,y0-d,x0+a,y0+d,grid,.78)+line(x0-d,y0+a,x0+d,y0+a,grid,.78);
    })+dot(x0,y0,R,'none',aqua,1.45);
  }
  function pendulum(a){
    const x=100,y=71, r=86, p=x+r*.48, q=y+r*.64;
    // Unit rod (.48,.64,.60). These two basis vectors span its tangent plane.
    const vec=(u,v)=>[p+.8*u+.36*v,q-.6*u+.48*v];
    const corners=[[-58,-50],[58,-50],[58,50],[-58,50]];
    const v=vec(56*cos(a),-56*sin(a));
    const side = dot(x,y,r,'#123446',grid,1)+oval(x,y,r,.21*r)+oval(x,y,r*.39,r)+
      path('M'+corners.map(t=>point(...vec(...t))).join('L')+'Z','#89bace',1.1,'#215c67')+
      line(...vec(-58,0),...vec(58,0),'#8bbdc5',1,'4 3')+
      line(...vec(0,-50),...vec(0,50),'#8bbdc5',1,'4 3')+
      line(x,y,p,q,ice,2.5)+dot(x,y,4,ice)+label(x-12,y-8,'O')+
      arrow(p,q,v[0],v[1],gold,3,8)+dot(p,q,5,ice,navy)+label(p+18,q+6,'p');
    const face = N(3,i=>dot(x0,y0,24*(i+1),'none',grid,1))+
      line(x0-86,y0,x0+86,y0,sky,1.2)+line(x0,y0-86,x0,y0+86,sky,1.2)+
      arrow(x0,y0,x0+72*cos(a),y0-72*sin(a),gold,3.5,9)+
      dot(x0,y0,5,ice,navy)+label(x0-14,y0+13,'p')+
      label(x0+87*cos(a),y0-87*sin(a),'v',gold,20);
    return [side,face];
  }
  function wind(deg) {
    // In the rotating frame V = a × p. Its on-screen projection has length proportional to depth.
    let marks='';
    for(let j=-3;j<=3;j++){
      const b=j*.26, y=y0+R*b, r=R*sqrt(1-b*b);
      marks+=line(x0-r,y,x0+r,y,'#588693',.8);
      for(const v of [-.68,-.22,.22,.68]){
        const u=x0+r*v, s=12*sqrt(1-b*b)*sqrt(1-v*v);
        marks+=arrow(u-s,y,u+s,y,aqua,1.85,5.2);
      }
    }
    const cap = N(2,i=>dot(x0,y0+(i?R:-R),5.2,gold,navy,1.5));
    return globe()+`<g transform="rotate(${deg} ${x0} ${y0})">`+
        line(x0,y0-94,x0,y0+94,ice,1.5,'4 4')+marks+cap+'</g>';
  }
  function rotation(deg,filled) {
    const a=rad(deg);
    const frame=filled?gridDisk():dot(x0,y0,R,'none',aqua,1.8);
    const rim=N(12,i=>dot(x0+R*cos(i*PI/6),y0-R*sin(i*PI/6),2.3,'#7297a6'));
    const mark=(r,k)=>{
      const u=x0+r*cos(a),v=y0-r*sin(a);
      return dot(x0+r,y0,5.4,'none',ice,1.6)+dot(u,v,4,k,navy,1.1);
    };
    const guide=a===0?'':path('M'+N(70,i=>point(x0+64*cos(i*a/70),y0-64*sin(i*a/70))+' ')+
      point(x0+64*cos(a),y0-64*sin(a)),sky,1.3);
    return frame+rim+guide+mark(R,gold)+(filled ? mark(42,aqua)+dot(x0,y0,4.2,ice,navy) : '');
  }
  const marker = (x,y) => dot(x,y,10,'none',gold,1)+dot(x,y,5.3,gold,navy);
  function target(angle,radius){
    const a=rad(angle), dx=radius*R*cos(a),dy=-radius*R*sin(a), x=x0+dx,y=y0+dy;
    const arrows=N(12,i=>{
      const u=x0+R*.95*cos(i*PI/6),v=y0+R*.95*sin(i*PI/6);
      return arrow(u,v,(u+x)/2,(v+y)/2,aqua,1.6,5);
    });
    const midX=(x0+x)/2,midY=(y0+y)/2;
    const tag=label(x+16*(dx>=0?1:-1),y+3,'a',gold);
    const field=gridDisk()+arrows+line(x0,y0,x,y,ice,1,'3 3')+
      arrow(x0,y0,midX,midY,ice,2.2,7)+dot(x0,y0,3,ice)+marker(x,y)+tag;
    const image=dot(x0,y0,R,'#112f43',sky,1.5)+dot(midX,midY,R/2,'#165759',aqua,1.7)+
      line(x0,y0,x,y,ice,1.2,'3 3')+dot(x0,y0,3,'none',ice)+marker(x,y)+tag+
      dot(midX,midY,3.5,ice,navy,1);
    return [field,image];
  }
  let clipNumber = 0;
  function torus(t) {
    // Upright torus (sqrt(x²+y²) - 3.5)² + z² = 1.5². Height y=t.
    const scale=15.25, outer=5*scale, inner=2*scale, level=y0-t*scale;
    const wet='#117775';
    const clip='mt-torus-'+(++clipNumber);
    let surface=`<defs><clipPath id="${clip}"><circle cx="${x0}" cy="${y0}" r="${outer}"/></clipPath></defs>`+
      dot(x0,y0,outer,'#254355')+
      `<rect x="0" y="${level}" width="254" height="198" fill="${wet}" clip-path="url(#${clip})"/>`+
      N(4,i=>dot(x0,y0,inner+9.15*(i+1),'none','#5e8992',.55))+
      N(32,i=>line(x0+inner*cos(i*PI/16),y0+inner*sin(i*PI/16),x0+outer*cos(i*PI/16),y0+outer*sin(i*PI/16),'#59828d',.6))+
      dot(x0,y0,inner,navy,sky,1.2)+dot(x0,y0,outer,'none',sky,1.2)+
      N(4,i=>dot(x0,y0+[inner,-inner,outer,-outer][i],2.8,ice,navy))+
      line(20,level,234,level,'#8fbbe7',1.2,'4 4');
    let top = line(15,y0,239,y0,grid,1,'3 4')+line(x0,y0-74,x0,y0+74,grid,1,'3 4')+
          label(231,y0+13,'x',sky,15)+label(x0+12,y0-70,'z',sky,15);
    if (abs(t)<5) {
      const a=sqrt(25-t*t)*scale, b=sqrt(Math.max(0,4-t*t))*scale;
      surface += line(x0-a,level,x0-b,level,gold,3.1)+line(x0+b,level,x0+a,level,gold,3.1);
      const bound=abs(t)<=2 ? PI : acos((abs(t)-3.5)/1.5);
      for(const sign of [-1,1]){
        const curve=N(241,i=>{
          const theta = -bound+2*bound*i/240;
          const x=sign*sqrt(Math.max(0,(3.5+1.5*cos(theta))**2-t*t));
          return point(x0+x*scale,y0-1.5*sin(theta)*scale)+' ';
        });
        top+=path('M'+curve,gold,2.8);
      }
      if(abs(t)===2) top+=dot(x0,y0,3.8,ice,navy);
    } else if(abs(t)===5){
      surface+=dot(x0,level,4.5,gold);
      top+=dot(x0,y0,4.5,gold);
    } else {
      top+=label(x0, y0, '∅', ice,27);
    }
    return [surface,top];
  }
  function waterStatus(t){
    if (t < -5) return ['No waterline','The water is below the entire torus. Nothing is wet.'];
    if (t === -5) return ['Minimum','First contact. The waterline and the wet set each consist of one point.'];
    if (t < -2) return ['One loop','The wet surface is a single disk. Raise the water to the lower saddle at −2.'];
    if (t === -2) return ['Lower saddle','The waterline meets itself in a figure eight. Raise the level by one small step to separate the loops.'];
    if (t < 2) return ['Two loops','The wet surface is still connected. Trace a path through the wet bottom of the ring.'];
    if (t === 2) return ['Upper saddle','The two loops meet in a figure eight. Just above this height they become one loop.'];
    if (t < 5) return ['One loop','Only a dry cap remains. Compare this wet surface with the disk near the minimum.'];
    if (t === 5) return ['Maximum','The last loop has shrunk to a point. The whole torus is wet.'];
    return ['No waterline','The torus is completely submerged. The wet surface has no boundary.'];
  }
  function antipode(deg,mode){
    const a=rad(deg), p=R*cos(a),q=-R*sin(a);
    const pair=(disk,wind)=>{
      // Point p moves around the great circle in the viewing plane.
      let v=disk ? gridDisk() : globe();
      if(wind){
        v+=arrow(x0+p,y0+q,x0+p+q*.53,y0+q-p*.53,aqua,2.8,8);
        v+=dot(x0,y0,4.3,gold,navy);
      }else{
        v+=line(x0+p,y0+q,x0-p,y0-q,sky,1.4,'4 4');
        v+=dot(x0-p,y0-q,5.3,aqua,navy)+label(x0-p*1.14,y0-q*1.14,'−p',aqua);
        if(disk) v+=dot(x0,y0,5,gold,navy)+label(x0+13,y0-11,'0',gold);
      }
      return v+dot(x0+p,y0+q,5.25,ice,navy)+label(x0+p*1.14,y0+q*1.14,'p');
    };
    return [pair(false,false),pair(mode==='ball',mode==='wind')];
  }

  const models = {
    q1: {
      title:'One position, many velocities',
      task:'Turn the gold arrow in the tangent plane. Reverse it and watch what stays in place.',
      discuss:'What extra information would two closely spaced photographs give you?',
      knobs:[['angle','Direction',0,360,1,32,'°']],
      buttons:[['Reverse velocity',s=>{s.angle=(s.angle+180)%360;}],['Reset',s=>{s.angle=32;}]],
      draw:s=>pendulum(rad(s.angle)),
      captions:()=>['Rod and tangent plane','Tangent plane, face on'],
      explain:s=>['Same position p','The arrow stays perpendicular to the rod in space, even if the projected angle looks different. The right view keeps the speed constant.']
    },
    q2:{
      title:'Move the calm spots',
      task:'Tilt the spin axis. Track the two gold points while the old poles start to move.',
      discuss:'Our spin has exactly two zeros. How many does the hairy ball theorem guarantee for an arbitrary continuous tangent field?',
      knobs:[['angle','Axis tilt',-90,90,1,34,'°']],
      buttons:[['Vertical',{angle:0}],['Horizontal',{angle:90}]],
      draw:s=>[wind(0),wind(s.angle)],
      captions:s=>['Original rotation','Tilted axis · '+s.angle+'°'],
      explain:s=>['Two zeros in this field',s.angle===0?'The axis passes through the original poles. Tilt it and watch both endpoints.':'Each gold point lies on the new axis, so its circle of motion has radius zero. Only the locations changed.']
    },
    q3:{
      title:'A turn of the circle and disk',
      task:'Give both shapes the same turn. Follow the gold point from its white starting ring. Try a full turn as well.',
      discuss:'A rotation preserves the whole outline. Why does that tell us so little about individual fixed points?',
      knobs:[['angle','Rotation',0,360,1,90,'°']],
      buttons:[['Quarter turn',{angle:90}],['Full turn',{angle:360}]],
      draw:s=>[rotation(s.angle,false),rotation(s.angle,true)],
      captions:s=>['Circle · '+(s.angle%360?'none fixed':'all fixed'),'Disk · '+(s.angle%360?'center fixed':'all fixed')],
      explain:s=>s.angle%360?['The center stays put','It belongs to the filled disk. On the circle, every point has a new destination.']:['Every point is fixed','The final position agrees with the starting position on both shapes. A full turn gives the identity map.']
    },
    q4:{
      title:'Choose the fixed point',
      task:'Drag the gold target a on the left disk, or use the controls. Every point moves halfway toward a. The green disk on the right is the image.',
      discuss:'Can the only fixed point lie on the rim? What becomes of the old center when the target is on the rim?',
      knobs:[['angle','Direction',0,360,1,29,'°'],['distance','Distance from center',0,100,1,62,'%']],
      buttons:[['Center',{distance:0}],['Rim',{distance:100}]],
      draw:s=>target(s.angle,s.distance/100),
      captions:()=>['Starting points and arrows','Destinations after one step'],
      explain:s=>['f(x) = (x + a) / 2',s.distance===0?'The target coincides with the old center. All other points move inward.':
        'Only a stays fixed. The old center moves '+(s.distance/2)+'% of the radius toward a, to the white dot at the center of the smaller disk.']
    },
    q5:{
      title:'Raise the waterline',
      task:'Move the water up the upright torus. Compare the green wet surface with the gold waterline viewed from above. Stop exactly at both saddles.',
      discuss:'At heights −3 and +3 there is one loop. Can you identify a difference between the two wet surfaces?',
      knobs:[['height','Water height',-6,6,.1,-2.6,'']],
      buttons:[['Minimum',{height:-5}],['Lower saddle',{height:-2}],['Upper saddle',{height:2}],['Maximum',{height:5}]],
      draw:s=>torus(s.height),
      captions:()=>['Front view · wet surface','Top view · waterline'],
      explain:s=>waterStatus(s.height)
    },
    q6:{
      title:'A point or a tangent vector?',
      task:'Move p along a great circle. Compare its opposite point on the left with two choices on the right. Try both the filled ball and the wind field.',
      discuss:'Why is the origin available for the map on the ball? Which assumption would you need to apply the hairy ball theorem?',
      knobs:[['angle','Position of p',0,360,1,36,'°']],
      initial:{mode:'ball'},
      buttons:[['Filled ball',{mode:'ball'}],['Wind field',{mode:'wind'}]],
      draw:s=>antipode(s.angle,s.mode),
      captions:s=>['Sphere · p goes to −p',s.mode==='ball'?'Ball · central slice':'Sphere · tangent velocity'],
      explain:s=>s.mode==='ball'?['The origin is fixed only in the ball','The sphere contains no point equal to its own opposite. Extending the rule to the solid ball adds the center, which stays fixed.']:
        ['The arrow is a velocity','The right sphere spins about the viewing axis. Its two poles project to the same gold dot. The antipodal map assigns a destination, so the tangent field theorem does not apply to it.']
    }
  };
  window.mountLab = function mountLab(container,id){
    const model = Object.hasOwn(models,id) && models[id];
    container.replaceChildren();
    if(!model) return;
    const lab=document.createElement('section');
    lab.className='mt-lab';
    const state={...model.initial};
    lab.innerHTML=`
      <h2 class="mt-title">${model.title}</h2>
      <p class="mt-instructions">${model.task}</p>
      <div class="mt-views">${N(2,()=>`<figure class="mt-scene"><svg viewBox="0 0 254 198" role="img"></svg><figcaption></figcaption></figure>`)}</div>
      <div class="mt-ctrl">
        ${model.knobs.map(([name,title,min,max,step,value])=>{
          state[name]=value;
          return `<label class="mt-knob"><span>${title}</span><output aria-hidden="true"></output><input type="range" name="${name}" aria-label="${title}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
        }).join('')}
        <div class="mt-presets">${model.buttons.map(([title])=>`<button type="button">${title}</button>`).join('')}</div>
      </div>
      <p class="mt-readout" role="status" aria-atomic="true"><b></b> <span></span></p>
      <p class="mt-discuss"><strong>Discuss</strong> ${model.discuss}</p>`;
    container.appendChild(lab);

    const views=lab.querySelectorAll('svg'), captions=lab.querySelectorAll('figcaption');
    const knobs=lab.querySelectorAll('input'), values=lab.querySelectorAll('output'), presets=lab.querySelectorAll('button');
    const headline=lab.querySelector('.mt-readout b'), detail=lab.querySelector('.mt-readout span');
    function repaint(){
      const pictures=model.draw(state),labels=model.captions(state);
      views.forEach((view,i)=>{
        view.innerHTML=pictures[i];
        view.setAttribute('aria-label',labels[i]);
        captions[i].textContent=labels[i];
      });
      knobs.forEach((knob,i)=>{
        knob.value=state[knob.name];
        values[i].textContent=state[knob.name]+model.knobs[i][6];
        knob.setAttribute('aria-valuetext',values[i].textContent);
      });
      presets.forEach((button,i)=>{
        const change=model.buttons[i][1];
        if(typeof change==='object')button.setAttribute('aria-pressed',String(Object.entries(change).every(([k,v])=>state[k]===v)));
      });
      const [title,body]=model.explain(state);
      if(headline.textContent!==title+'.') headline.textContent=title+'.';
      if(detail.textContent!==body)detail.textContent=body;
    }
    knobs.forEach(knob=>knob.addEventListener('input',()=>{
      state[knob.name]=Number(knob.value);repaint();
    }));
    presets.forEach((button,i)=>button.addEventListener('click',()=>{
      const change=model.buttons[i][1];
      if(typeof change==='function')change(state);
      else Object.assign(state,change);
      repaint();
    }));
    if(id==='q4'){
      const targetDisk=views[0];
      targetDisk.classList.add('mt-draggable');
      function place(evt){
        const matrix=targetDisk.getScreenCTM();
        if(!matrix)return;
        const p=new DOMPoint(evt.clientX,evt.clientY).matrixTransform(matrix.inverse());
        const x=p.x-x0,y=y0-p.y;
        state.distance=Math.min(100,Math.round(100*hypot(x,y)/R));
        if(state.distance)state.angle=(Math.round(atan2(y,x)*180/PI)+360)%360;
        repaint();
      }
      targetDisk.addEventListener('pointerdown',e=>{
        if(!e.isPrimary || e.button!==0)return;
        targetDisk.setPointerCapture(e.pointerId);
        place(e);
      });
      targetDisk.addEventListener('pointermove',e=>{
        if(targetDisk.hasPointerCapture(e.pointerId))place(e);
      });
    }
    repaint();
  };
})();

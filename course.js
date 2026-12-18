window.COURSE = {
  "version": "mat6310-l01-30c25b74b861",
  "chapters": [
    {
      "id": "01",
      "title": "The pendulum",
      "src": "media/01.mp4",
      "captions": "media/01.vtt",
      "poster": "media/01.jpg",
      "duration": 111.03333333333333,
      "questions": [
        {
          "id": "q1",
          "prompt": "Two photographs show the bob at exactly the same position. Which pair of velocities could the bob have?",
          "options": [
            "Only identical velocities, since the position is the same.",
            "Opposite nonzero velocities, both perpendicular to the rod.",
            "One velocity along the rod and another across it."
          ],
          "answer": 1,
          "feedback": [
            "Picture the bob passing the same spot on its return swing. The position matches, but the direction of travel can reverse.",
            "The two arrows can point in opposite directions in the tangent plane. The fixed length of the rod rules out motion along the rod.",
            "A nonzero component along the rod would change the distance to the pivot. Both velocities have to lie in the tangent plane."
          ],
          "hint": "Imagine watching a swing in reverse. What changes at the instant shown in the photograph?",
          "time": 37.902
        }
      ],
      "cues": [
        {
          "start": 4.1,
          "end": 7.6795,
          "text": "What can the shape of a space tell us before we start calculating?"
        },
        {
          "start": 8.0983,
          "end": 9.8028,
          "text": "Let's begin with a photograph."
        },
        {
          "start": 10.2148,
          "end": 12.8426,
          "text": "A small weight hangs from the end of a rigid rod."
        },
        {
          "start": 13.2545,
          "end": 17.0614,
          "text": "The other end is fixed, and the rod can swing in any direction."
        },
        {
          "start": 17.4733,
          "end": 19.533,
          "text": "Freeze the picture halfway through a swing."
        },
        {
          "start": 19.9449,
          "end": 22.0472,
          "text": "We can see exactly where the weight is."
        },
        {
          "start": 22.4591,
          "end": 23.9505,
          "text": "Can we tell which way it's moving?"
        },
        {
          "start": 24.3625,
          "end": 28.5955,
          "text": "Imagine taking a second photograph at precisely the same position."
        },
        {
          "start": 29.0074,
          "end": 32.246,
          "text": "Could the weight have two different velocities in those two pictures?"
        },
        {
          "start": 32.658,
          "end": 37.1324,
          "text": "Try drawing a possible pair of arrows before we let the pendulum move again."
        },
        {
          "start": 42.6667,
          "end": 45.9547,
          "text": "Yes. It could pass through this point on the way down,"
        },
        {
          "start": 46.324,
          "end": 48.3979,
          "text": "and later pass through it on the way back up."
        },
        {
          "start": 48.8098,
          "end": 52.1479,
          "text": "Those velocities could even point in opposite directions."
        },
        {
          "start": 52.5598,
          "end": 55.1593,
          "text": "But there's a restriction on every arrow you draw."
        },
        {
          "start": 55.5712,
          "end": 58.6252,
          "text": "The rod keeps the weight at a fixed distance from the pivot."
        },
        {
          "start": 59.0371,
          "end": 62.1479,
          "text": "At this instant the weight can't be moving along the rod,"
        },
        {
          "start": 62.6167,
          "end": 64.6479,
          "text": "either toward the pivot or away from it."
        },
        {
          "start": 65.0598,
          "end": 69.6479,
          "text": "The possible velocity arrows lie in the plane perpendicular to the rod."
        },
        {
          "start": 70.0598,
          "end": 73.3411,
          "text": "That's the tangent plane to the sphere at the point we're looking at."
        },
        {
          "start": 74.4667,
          "end": 77.1087,
          "text": "A photograph gives us a point on the sphere."
        },
        {
          "start": 77.5275,
          "end": 81.2349,
          "text": "To start the motion from that instant, we also need the velocity."
        },
        {
          "start": 81.6468,
          "end": 85.2263,
          "text": "So imagine keeping a little record for each possible state."
        },
        {
          "start": 85.6382,
          "end": 87.6411,
          "text": "The first entry is a position."
        },
        {
          "start": 88.053,
          "end": 92.2292,
          "text": "The second is a vector in the tangent plane at that particular position."
        },
        {
          "start": 92.6411,
          "end": 95.7519,
          "text": "As the position changes, the plane changes with it."
        },
        {
          "start": 96.1638,
          "end": 100.2547,
          "text": "Mathematicians call the collection of all these pairs the tangent bundle of"
        },
        {
          "start": 100.269,
          "end": 103.5502,
          "text": "the sphere. For today, just remember the picture."
        },
        {
          "start": 103.9621,
          "end": 106.6752,
          "text": "Over each point there's a whole plane of choices,"
        },
        {
          "start": 106.8882,
          "end": 109.1184,
          "text": "including the choice of zero velocity."
        }
      ]
    },
    {
      "id": "02",
      "title": "Wind on a sphere",
      "src": "media/02.mp4",
      "captions": "media/02.vtt",
      "poster": "media/02.jpg",
      "duration": 367.26666666666665,
      "questions": [
        {
          "id": "q2",
          "prompt": "A sphere spins steadily about an axis through its center. If we tilt the axis, where will the calm spots be?",
          "options": [
            "At the original north and south poles.",
            "Nowhere, since the original poles are moving.",
            "Where the new axis meets the sphere."
          ],
          "answer": 2,
          "feedback": [
            "The old poles are now away from the rotation axis. Each travels around a small circle and has a nonzero velocity.",
            "The old poles start moving, but the new axis still passes through the sphere. Look at the two points on that axis.",
            "Those two points trace circles of radius zero. This rotation has two zeros. The hairy ball theorem guarantees at least one zero for any continuous tangent field on the sphere."
          ],
          "hint": "Pick a point and imagine the circle it traces during one revolution. What determines that circle’s radius?",
          "time": 182.154
        }
      ],
      "cues": [
        {
          "start": 4.1,
          "end": 5.6199,
          "text": "Now change the experiment."
        },
        {
          "start": 6.0386,
          "end": 10.3284,
          "text": "Keep the sphere, put away the rod, and imagine drawing a weather map."
        },
        {
          "start": 10.7403,
          "end": 13.8085,
          "text": "At each point, measure the horizontal wind at noon."
        },
        {
          "start": 14.2205,
          "end": 18.0841,
          "text": "There's one reading at each location, all taken at the same instant."
        },
        {
          "start": 18.496,
          "end": 20.925,
          "text": "Draw an arrow in the direction of the wind,"
        },
        {
          "start": 21.1807,
          "end": 23.2261,
          "text": "with its length proportional to the speed."
        },
        {
          "start": 23.6381,
          "end": 25.7261,
          "text": "A calm spot gets the zero vector."
        },
        {
          "start": 26.1381,
          "end": 27.5443,
          "text": "Notice what we've changed."
        },
        {
          "start": 27.9563,
          "end": 31.7205,
          "text": "With the pendulum we were collecting all possible velocities at each"
        },
        {
          "start": 31.7347,
          "end": 35.3994,
          "text": "position. A wind map picks just one vector at each point."
        },
        {
          "start": 35.8114,
          "end": 38.4534,
          "text": "This is what we mean by a tangent vector field."
        },
        {
          "start": 39.6,
          "end": 41.9864,
          "text": "The word horizontal deserves a moment."
        },
        {
          "start": 42.4051,
          "end": 46.9648,
          "text": "For someone standing on a sphere, horizontal means perpendicular to the"
        },
        {
          "start": 46.979,
          "end": 51.7801,
          "text": "local radius. A direction that's horizontal at the equator can point"
        },
        {
          "start": 51.7943,
          "end": 53.3,
          "text": "straight up at the north pole."
        },
        {
          "start": 53.7119,
          "end": 57.0074,
          "text": "You might be tempted to draw the same long arrow everywhere,"
        },
        {
          "start": 57.4335,
          "end": 59.2375,
          "text": "all pointing toward the top of the room."
        },
        {
          "start": 59.6494,
          "end": 63.7545,
          "text": "That gives a beautifully uniform collection of arrows in three-dimensional"
        },
        {
          "start": 63.7687,
          "end": 67.5756,
          "text": "space. The trouble is that some of them stick out of the surface."
        },
        {
          "start": 67.9875,
          "end": 72.2062,
          "text": "Our wind has to stay tangent, even on the far side of the globe where we"
        },
        {
          "start": 72.2205,
          "end": 72.9733,
          "text": "can't see it."
        },
        {
          "start": 74.1333,
          "end": 75.4543,
          "text": "There's one more condition."
        },
        {
          "start": 75.8731,
          "end": 80.2339,
          "text": "If I walk a very short distance, I want the wind vector to change by very"
        },
        {
          "start": 80.2481,
          "end": 82.4214,
          "text": "little. We call that continuity."
        },
        {
          "start": 82.8333,
          "end": 85.106,
          "text": "Picture walking across a seam on a map."
        },
        {
          "start": 85.518,
          "end": 89.6941,
          "text": "If the arrows suddenly flip from a strong east wind to a strong west wind,"
        },
        {
          "start": 89.9498,
          "end": 91.5265,
          "text": "the map fails this condition."
        },
        {
          "start": 91.9385,
          "end": 96.1856,
          "text": "But if the wind dies away to zero first and then builds up in the opposite"
        },
        {
          "start": 96.1998,
          "end": 99.0975,
          "text": "direction, the vectors can change continuously."
        },
        {
          "start": 99.5095,
          "end": 101.0578,
          "text": "That's a useful distinction."
        },
        {
          "start": 101.4697,
          "end": 106.1856,
          "text": "A zero vector has no preferred direction, but it still fits perfectly well"
        },
        {
          "start": 106.1998,
          "end": 107.6202,
          "text": "into a continuous field."
        },
        {
          "start": 108.7667,
          "end": 111.4229,
          "text": "Let's try to design a wind with no calm spots."
        },
        {
          "start": 111.8417,
          "end": 114.8388,
          "text": "Give the globe a steady spin about a vertical axis."
        },
        {
          "start": 115.2507,
          "end": 119.4127,
          "text": "Imagine painting a small dot at the equator and another much closer to the"
        },
        {
          "start": 119.4269,
          "end": 123.8445,
          "text": "north pole. During one revolution, each dot travels once around its own"
        },
        {
          "start": 123.8587,
          "end": 128.2763,
          "text": "circle. They finish at the same time, but the equatorial dot has much"
        },
        {
          "start": 128.2905,
          "end": 131.8417,
          "text": "farther to go. So which velocity arrow should be longer?"
        },
        {
          "start": 132.2536,
          "end": 133.4042,
          "text": "The one at the equator."
        },
        {
          "start": 133.8161,
          "end": 136.9979,
          "text": "Moving toward the axis, the circles get smaller,"
        },
        {
          "start": 137.3388,
          "end": 138.6172,
          "text": "and the arrows get shorter."
        },
        {
          "start": 139.0292,
          "end": 143.0632,
          "text": "Think about the difference between angular speed and distance traveled per"
        },
        {
          "start": 143.0775,
          "end": 146.657,
          "text": "second. Keep following that pattern all the way to the pole."
        },
        {
          "start": 147.8,
          "end": 150.371,
          "text": "The two points on the axis don't move at all."
        },
        {
          "start": 150.7898,
          "end": 153.9716,
          "text": "We've made a continuous tangent field with two zeros."
        },
        {
          "start": 154.3835,
          "end": 157.7216,
          "text": "A natural objection is that we chose the poles ourselves."
        },
        {
          "start": 158.1335,
          "end": 161.7841,
          "text": "There was nothing special about the vertical direction in the original"
        },
        {
          "start": 161.7983,
          "end": 165.662,
          "text": "problem. So let's loosen the axis and tip it to one side,"
        },
        {
          "start": 166.0739,
          "end": 169.0995,
          "text": "keeping the globe spinning steadily about the new axis."
        },
        {
          "start": 169.5114,
          "end": 173.4886,
          "text": "Before we do that, decide where you expect the calm spots to go."
        },
        {
          "start": 173.9006,
          "end": 176.8551,
          "text": "Can tilting the axis make every single arrow nonzero,"
        },
        {
          "start": 177.2955,
          "end": 179.1989,
          "text": "or will some points still be at rest?"
        },
        {
          "start": 179.6108,
          "end": 181.3722,
          "text": "Mark your prediction on the sphere."
        },
        {
          "start": 186.9333,
          "end": 188.4816,
          "text": "Look at the old north pole."
        },
        {
          "start": 188.9004,
          "end": 192.2526,
          "text": "It now travels around a circle, so the wind there has picked up."
        },
        {
          "start": 192.6646,
          "end": 196.6845,
          "text": "Meanwhile, the tilted axis meets the sphere at two new points."
        },
        {
          "start": 197.0964,
          "end": 198.7441,
          "text": "Those are our new calm spots."
        },
        {
          "start": 199.156,
          "end": 201.0879,
          "text": "We've managed to move the zeros."
        },
        {
          "start": 201.4998,
          "end": 203.2754,
          "text": "We haven't managed to get rid of them."
        },
        {
          "start": 203.6873,
          "end": 206.4856,
          "text": "How much can we conclude from this little experiment?"
        },
        {
          "start": 206.8975,
          "end": 209.6958,
          "text": "We've tried winds made by spinning a rigid sphere."
        },
        {
          "start": 210.1077,
          "end": 212.4089,
          "text": "Real wind maps are much more flexible."
        },
        {
          "start": 212.8208,
          "end": 216.0595,
          "text": "They can speed up in one region, slow down in another,"
        },
        {
          "start": 216.3862,
          "end": 217.4515,
          "text": "and bend around a storm."
        },
        {
          "start": 217.8635,
          "end": 219.9799,
          "text": "Could a more ingenious design succeed?"
        },
        {
          "start": 221.1333,
          "end": 222.71,
          "text": "Here's the remarkable result."
        },
        {
          "start": 223.1288,
          "end": 227.2339,
          "text": "Every continuous tangent vector field on the two-dimensional sphere vanishes"
        },
        {
          "start": 227.2481,
          "end": 230.6288,
          "text": "somewhere. This is often called the hairy ball theorem."
        },
        {
          "start": 231.0407,
          "end": 235.1316,
          "text": "Think of trying to comb a ball covered in hair so that each hair lies flat"
        },
        {
          "start": 235.1458,
          "end": 238.7112,
          "text": "along the surface. If every hair gave us a well-defined,"
        },
        {
          "start": 238.9952,
          "end": 243.2992,
          "text": "nonzero tangent direction, and the directions varied continuously,"
        },
        {
          "start": 243.626,
          "end": 246.6231,
          "text": "we would have exactly the wind map we've been trying to make."
        },
        {
          "start": 247.035,
          "end": 248.8248,
          "text": "The theorem says we can't do it."
        },
        {
          "start": 249.2367,
          "end": 253.214,
          "text": "However elaborate the pattern, somewhere the requirements have to give way."
        },
        {
          "start": 253.626,
          "end": 257.0635,
          "text": "For a continuous tangent wind, that means zero speed."
        },
        {
          "start": 258.2,
          "end": 262.7739,
          "text": "Suppose a classmate writes down that every wind map on a sphere has exactly"
        },
        {
          "start": 262.7881,
          "end": 265.9057,
          "text": "two calm spots. Where did that number come from?"
        },
        {
          "start": 266.3176,
          "end": 267.9653,
          "text": "The picture of the spinning globe."
        },
        {
          "start": 268.3773,
          "end": 271.3744,
          "text": "The theorem itself only promises at least one."
        },
        {
          "start": 271.7864,
          "end": 274.6273,
          "text": "To see how much freedom the word somewhere leaves us,"
        },
        {
          "start": 274.8545,
          "end": 279.2011,
          "text": "imagine gradually slowing the rotating wind as it approaches the equator"
        },
        {
          "start": 279.2153,
          "end": 283.6045,
          "text": "from either side. Let its speed fall all the way to zero along the equator."
        },
        {
          "start": 284.0165,
          "end": 287.6671,
          "text": "Now we have a whole circle of calm points as well as the two poles."
        },
        {
          "start": 288.079,
          "end": 291.7153,
          "text": "We've changed the speed continuously while keeping the arrows tangent."
        },
        {
          "start": 292.8667,
          "end": 296.6735,
          "text": "Now suppose you download wind measurements from a thousand weather stations."
        },
        {
          "start": 297.0922,
          "end": 299.649,
          "text": "Every station reports a positive speed."
        },
        {
          "start": 300.061,
          "end": 302.9019,
          "text": "Has the theorem just failed an experimental test?"
        },
        {
          "start": 303.3138,
          "end": 305.899,
          "text": "Take a moment to separate the data from the model."
        },
        {
          "start": 306.311,
          "end": 309.6775,
          "text": "Imagine plotting each reading as a single dot on a globe."
        },
        {
          "start": 310.0894,
          "end": 314.1093,
          "text": "The stations tell us what happens at a thousand individual locations."
        },
        {
          "start": 314.5212,
          "end": 318.5553,
          "text": "The theorem concerns a continuous field defined at every point of the"
        },
        {
          "start": 318.5695,
          "end": 321.8365,
          "text": "sphere. A calm point might lie between stations."
        },
        {
          "start": 322.2485,
          "end": 325.061,
          "text": "And if the instrument also measures vertical motion,"
        },
        {
          "start": 325.4303,
          "end": 327.3905,
          "text": "you're looking at a different kind of vector."
        },
        {
          "start": 327.8025,
          "end": 331.8082,
          "text": "Before using the result, we have to know what was measured and where the"
        },
        {
          "start": 331.8223,
          "end": 332.9019,
          "text": "model applies."
        },
        {
          "start": 334.0333,
          "end": 337.2294,
          "text": "Let's keep the idea of motion and change what we record."
        },
        {
          "start": 337.6481,
          "end": 342.222,
          "text": "So far, an arrow has told us how fast a point is moving at one instant."
        },
        {
          "start": 342.6339,
          "end": 346.5117,
          "text": "Now take two photographs, one before a movement and one after."
        },
        {
          "start": 346.9237,
          "end": 350.9862,
          "text": "Pick a marked point in the first photograph and find its destination in the"
        },
        {
          "start": 351.0004,
          "end": 354.6367,
          "text": "second. The new record pairs a point with another point."
        },
        {
          "start": 355.0487,
          "end": 358.685,
          "text": "We're going to ask whether any point ends up exactly where it began."
        },
        {
          "start": 359.097,
          "end": 361.9379,
          "text": "To make the question concrete, start with a hoop,"
        },
        {
          "start": 362.3782,
          "end": 365.3754,
          "text": "and then imagine filling in the entire disk inside it."
        }
      ]
    },
    {
      "id": "03",
      "title": "Fixed points",
      "src": "media/03.mp4",
      "captions": "media/03.vtt",
      "poster": "media/03.jpg",
      "duration": 444.6666666666667,
      "questions": [
        {
          "id": "q3",
          "prompt": "Rotate a circle and a filled closed disk through 90° about their centers. Which rotation has a fixed point?",
          "options": [
            "The rotation of the closed disk only.",
            "The rotation of the circle only.",
            "Both rotations.",
            "Neither rotation."
          ],
          "answer": 0,
          "feedback": [
            "The center belongs to the disk and stays put. The circle consists only of points on the rim, and each of them moves.",
            "Every point on the rim travels a quarter turn. Filling in the disk adds the center, which stays fixed.",
            "Each shape has the same outline after the turn, but a fixed point must keep its own position. The center is missing from the circle.",
            "Track the point at the center of the filled disk. Its distance from the rotation axis is zero, so it stays put."
          ],
          "hint": "A fixed point must belong to the domain. List the points available in each of the two shapes.",
          "time": 39.414
        },
        {
          "id": "q4",
          "prompt": "Every point moves halfway toward the same off-center target in the disk. Where does the center go, and which point stays fixed?",
          "options": [
            "The center stays put. Only the center is fixed.",
            "The center lands on the target. Only the target is fixed.",
            "The center moves halfway. No point stays fixed.",
            "The center moves halfway. Only the target is fixed."
          ],
          "answer": 3,
          "feedback": [
            "The center and the target are distinct. The segment between them has positive length, so the center moves.",
            "The target is fixed, but a single application of the rule takes the center only to the midpoint of the segment.",
            "Apply the rule to the target itself. Its segment has length zero, so the midpoint coincides with the starting point.",
            "The center lands halfway along its segment. The target alone has a segment of length zero, so it is the unique fixed point of this particular map."
          ],
          "hint": "Draw the segment twice. Start at the center first, then start at the target. Compare the two lengths.",
          "time": 112.4673
        }
      ],
      "cues": [
        {
          "start": 4.1,
          "end": 6.8131,
          "text": "On the sphere, we gave each point a velocity."
        },
        {
          "start": 7.2318,
          "end": 8.7801,
          "text": "Let's change the experiment."
        },
        {
          "start": 9.192,
          "end": 11.6636,
          "text": "This time, give each point a destination."
        },
        {
          "start": 12.0756,
          "end": 16.1523,
          "text": "A point whose destination is its own starting position is called a fixed"
        },
        {
          "start": 16.1665,
          "end": 20.4705,
          "text": "point. Imagine a thin circular hoop with little ink marks all around it."
        },
        {
          "start": 20.8824,
          "end": 23.1693,
          "text": "Turn it through ninety degrees about its center."
        },
        {
          "start": 23.5813,
          "end": 25.9818,
          "text": "Now fill in the hoop to make a closed disk,"
        },
        {
          "start": 26.3795,
          "end": 29.3483,
          "text": "mark the whole disk, and give it the very same turn."
        },
        {
          "start": 29.7602,
          "end": 31.3795,
          "text": "Track the individual marks."
        },
        {
          "start": 31.7915,
          "end": 33.8654,
          "text": "Which of these two maps has a fixed point?"
        },
        {
          "start": 34.2773,
          "end": 36.8199,
          "text": "The turn of the circle, the turn of the disk,"
        },
        {
          "start": 37.246,
          "end": 38.6239,
          "text": "both, or neither?"
        },
        {
          "start": 44.1667,
          "end": 46.5388,
          "text": "Only the turn of the disk has a fixed point."
        },
        {
          "start": 46.9576,
          "end": 49.1167,
          "text": "Look at the mark on the far right of the hoop."
        },
        {
          "start": 49.5286,
          "end": 53.0087,
          "text": "After a counterclockwise quarter turn, it sits at the top."
        },
        {
          "start": 53.4206,
          "end": 56.3042,
          "text": "Every mark around the rim has changed its address,"
        },
        {
          "start": 56.6451,
          "end": 59.5144,
          "text": "even though the outline looks exactly as it did before."
        },
        {
          "start": 59.9263,
          "end": 62.1707,
          "text": "You might want to nominate the center of the hoop."
        },
        {
          "start": 62.5826,
          "end": 64.1167,
          "text": "There's a lovely catch here."
        },
        {
          "start": 64.5286,
          "end": 66.5457,
          "text": "The center isn't a point of the circle."
        },
        {
          "start": 66.9576,
          "end": 70.6223,
          "text": "Fill in the disk, and the center becomes an eligible candidate."
        },
        {
          "start": 71.0343,
          "end": 75.5087,
          "text": "Under this rotation it stays put, while every other point travels along a"
        },
        {
          "start": 75.5229,
          "end": 76.503,
          "text": "circular arc."
        },
        {
          "start": 77.6333,
          "end": 80.0481,
          "text": "Perhaps the center has some special privilege."
        },
        {
          "start": 80.4669,
          "end": 82.91,
          "text": "Let's put that idea under a little pressure."
        },
        {
          "start": 83.322,
          "end": 86.518,
          "text": "Pick a target inside the disk, well away from the center."
        },
        {
          "start": 86.9299,
          "end": 90.126,
          "text": "Use this same target when you assign every destination."
        },
        {
          "start": 90.5379,
          "end": 94.3589,
          "text": "For any starting point, draw the straight segment from that point to the"
        },
        {
          "start": 94.3731,
          "end": 97.9668,
          "text": "target. The destination is the midpoint of this segment."
        },
        {
          "start": 98.3788,
          "end": 100.7935,
          "text": "Apply the rule once to the entire disk,"
        },
        {
          "start": 100.9924,
          "end": 105.3106,
          "text": "including its rim. Before the picture changes, make two predictions."
        },
        {
          "start": 105.7225,
          "end": 107.2424,
          "text": "Where does the old center land?"
        },
        {
          "start": 107.6544,
          "end": 111.7027,
          "text": "And which starting point, if any, is already at its own destination?"
        },
        {
          "start": 117.2333,
          "end": 120.5287,
          "text": "The center lands halfway between the center and the target."
        },
        {
          "start": 120.9475,
          "end": 122.7799,
          "text": "The target itself stays put."
        },
        {
          "start": 123.1919,
          "end": 127.7089,
          "text": "Its segment has length zero, so its midpoint is exactly where it started."
        },
        {
          "start": 128.1208,
          "end": 131.3879,
          "text": "Every other point takes a positive step toward the target."
        },
        {
          "start": 131.7998,
          "end": 135.635,
          "text": "Imagine choosing a different target and running the experiment again."
        },
        {
          "start": 136.047,
          "end": 138.8595,
          "text": "You can put the fixed point almost anywhere you like."
        },
        {
          "start": 139.2714,
          "end": 141.5725,
          "text": "In fact, you can put it right on the rim."
        },
        {
          "start": 141.9845,
          "end": 146.331,
          "text": "The segment from any point of the disk to a boundary point still lies inside"
        },
        {
          "start": 146.3452,
          "end": 150.5782,
          "text": "the closed disk. That little word closed lets us keep the boundary in the"
        },
        {
          "start": 150.5924,
          "end": 151.0754,
          "text": "picture."
        },
        {
          "start": 152.2333,
          "end": 153.6254,
          "text": "Let's give the target a name."
        },
        {
          "start": 154.0441,
          "end": 158.206,
          "text": "Call it A. The midpoint rule sends X to the average of X and A."
        },
        {
          "start": 158.6322,
          "end": 162.8083,
          "text": "Keep the original disk faintly visible and follow the images of the points"
        },
        {
          "start": 162.8225,
          "end": 165.5498,
          "text": "on its rim. They trace a smaller circle."
        },
        {
          "start": 165.9617,
          "end": 169.0441,
          "text": "The whole image is a disk of half the original radius,"
        },
        {
          "start": 169.172,
          "end": 170.7202,
          "text": "with its center halfway to A."
        },
        {
          "start": 171.2174,
          "end": 174.6833,
          "text": "Large parts of the original disk receive no points at all."
        },
        {
          "start": 175.0952,
          "end": 179.0299,
          "text": "This is an important distinction when you read the words maps the disk into"
        },
        {
          "start": 179.0441,
          "end": 182.2685,
          "text": "itself. Every destination must lie in the disk."
        },
        {
          "start": 182.6805,
          "end": 186.0327,
          "text": "We don't require every possible destination to be used."
        },
        {
          "start": 187.1667,
          "end": 189.5104,
          "text": "We've seen two different maps of the disk,"
        },
        {
          "start": 189.7661,
          "end": 191.7121,
          "text": "each with exactly one fixed point."
        },
        {
          "start": 192.1309,
          "end": 195.1138,
          "text": "Before you put the word exactly into a conjecture,"
        },
        {
          "start": 195.469,
          "end": 197.628,
          "text": "try the simplest possible instruction."
        },
        {
          "start": 198.04,
          "end": 199.5882,
          "text": "Leave every point where it is."
        },
        {
          "start": 200.0002,
          "end": 201.3638,
          "text": "That's the identity map."
        },
        {
          "start": 201.7757,
          "end": 204.361,
          "text": "The whole disk is now made of fixed points."
        },
        {
          "start": 204.7729,
          "end": 207.1877,
          "text": "There's a useful way to compare these pictures."
        },
        {
          "start": 207.5996,
          "end": 210.6962,
          "text": "At each starting point draw an arrow to its destination."
        },
        {
          "start": 211.1081,
          "end": 214.0343,
          "text": "For the identity, every arrow has length zero."
        },
        {
          "start": 214.4462,
          "end": 217.5996,
          "text": "For the midpoint map, just one arrow has length zero."
        },
        {
          "start": 218.0115,
          "end": 220.1564,
          "text": "These are displacement arrows in the plane."
        },
        {
          "start": 220.5684,
          "end": 223.1678,
          "text": "They record the result of applying the map once."
        },
        {
          "start": 224.3,
          "end": 225.8199,
          "text": "Here's the remarkable part."
        },
        {
          "start": 226.2386,
          "end": 229.6051,
          "text": "Take any continuous map of the closed disk into itself."
        },
        {
          "start": 230.017,
          "end": 234.1932,
          "text": "Somewhere in that disk, at least one point must land exactly where it"
        },
        {
          "start": 234.2074,
          "end": 237.233,
          "text": "started. This is the Brouwer fixed point theorem."
        },
        {
          "start": 237.6449,
          "end": 241.9915,
          "text": "It works in every dimension, with the closed unit ball in place of our disk."
        },
        {
          "start": 242.4034,
          "end": 245.0455,
          "text": "In one dimension that ball is a closed interval."
        },
        {
          "start": 245.4574,
          "end": 249.1222,
          "text": "In three dimensions it's the solid ball, including its surface."
        },
        {
          "start": 249.5341,
          "end": 253.1136,
          "text": "The theorem gives you the existence of a fixed point before you know the"
        },
        {
          "start": 253.1278,
          "end": 254.4347,
          "text": "formula for the map."
        },
        {
          "start": 254.8466,
          "end": 258.8807,
          "text": "Finding its location can be a very different mathematical problem."
        },
        {
          "start": 260.0333,
          "end": 262.5617,
          "text": "What work is continuity doing in that statement?"
        },
        {
          "start": 262.9805,
          "end": 267.185,
          "text": "Return to our midpoint rule and slide your starting point slowly across the"
        },
        {
          "start": 267.1992,
          "end": 270.8498,
          "text": "disk. Its destination moves smoothly along with it."
        },
        {
          "start": 271.2617,
          "end": 275.3669,
          "text": "Now imagine a controller who sends every point to one chosen target,"
        },
        {
          "start": 275.6935,
          "end": 277.0146,
          "text": "with a single exception."
        },
        {
          "start": 277.4265,
          "end": 279.8413,
          "text": "The target itself gets sent somewhere else."
        },
        {
          "start": 280.2532,
          "end": 282.3129,
          "text": "No point stays put under that rule."
        },
        {
          "start": 282.7248,
          "end": 286.0203,
          "text": "But watch what happens as the starting point approaches the target."
        },
        {
          "start": 286.4322,
          "end": 290.0543,
          "text": "The destination sits absolutely still until the last instant,"
        },
        {
          "start": 290.3952,
          "end": 294.8271,
          "text": "when it jumps. That single exception is enough to destroy continuity,"
        },
        {
          "start": 295.239,
          "end": 297.5117,
          "text": "so the new rule falls outside the theorem."
        },
        {
          "start": 298.6667,
          "end": 300.9252,
          "text": "Let's give ourselves a new design problem."
        },
        {
          "start": 301.344,
          "end": 305.7332,
          "text": "This time we want a map from the entire closed disk to its boundary circle."
        },
        {
          "start": 306.1451,
          "end": 307.8212,
          "text": "There's one condition on the rim."
        },
        {
          "start": 308.2331,
          "end": 311.2729,
          "text": "Every boundary point must stay exactly where it is."
        },
        {
          "start": 311.6848,
          "end": 315.5627,
          "text": "In the interior, you're free to choose any destination on the circle,"
        },
        {
          "start": 315.8894,
          "end": 318.6877,
          "text": "as long as your choices fit together continuously."
        },
        {
          "start": 319.0996,
          "end": 322.2814,
          "text": "A map like this would be called a retraction onto the boundary."
        },
        {
          "start": 322.6934,
          "end": 324.54,
          "text": "It would have plenty of fixed points."
        },
        {
          "start": 324.9519,
          "end": 327.4377,
          "text": "Every single point on the rim would be fixed."
        },
        {
          "start": 327.8496,
          "end": 329.8667,
          "text": "So the question here is quite different."
        },
        {
          "start": 330.2786,
          "end": 333.29,
          "text": "Can we satisfy all those boundary instructions at once?"
        },
        {
          "start": 334.4333,
          "end": 336.0811,
          "text": "Take a moment to invent a rule."
        },
        {
          "start": 336.4998,
          "end": 338.872,
          "text": "The most tempting one is to start at the center,"
        },
        {
          "start": 339.2129,
          "end": 343.6873,
          "text": "draw a ray through your chosen point, and follow that ray out to the circle."
        },
        {
          "start": 344.0992,
          "end": 346.1021,
          "text": "On the rim this works beautifully."
        },
        {
          "start": 346.514,
          "end": 350.0793,
          "text": "Each boundary point is already at the end of its own radius."
        },
        {
          "start": 350.4913,
          "end": 352.9202,
          "text": "Now choose a point just to the right of the center."
        },
        {
          "start": 353.3322,
          "end": 356.0168,
          "text": "Its destination is the eastern edge of the disk."
        },
        {
          "start": 356.4288,
          "end": 358.5452,
          "text": "Choose a point just to the left instead."
        },
        {
          "start": 358.9572,
          "end": 361.0879,
          "text": "Its destination is the western edge."
        },
        {
          "start": 361.4998,
          "end": 364.71,
          "text": "Bring those starting points closer and closer together."
        },
        {
          "start": 365.122,
          "end": 368.0055,
          "text": "Their destinations stay a full diameter apart."
        },
        {
          "start": 369.1667,
          "end": 373.144,
          "text": "At the center, the radial instruction has no direction to follow."
        },
        {
          "start": 373.5627,
          "end": 377.057,
          "text": "Choosing an arbitrary destination there won't repair that jump."
        },
        {
          "start": 377.469,
          "end": 379.9263,
          "text": "Now comes the distinction I want you to remember."
        },
        {
          "start": 380.3382,
          "end": 384.4292,
          "text": "We tried one particular construction, and we found its weak spot."
        },
        {
          "start": 384.8411,
          "end": 387.7956,
          "text": "A cleverer construction might seem worth looking for."
        },
        {
          "start": 388.2076,
          "end": 392.4831,
          "text": "The no retraction theorem tells us that every continuous attempt to meet"
        },
        {
          "start": 392.4973,
          "end": 394.1308,
          "text": "these requirements must fail."
        },
        {
          "start": 394.5428,
          "end": 398.8042,
          "text": "This is the disk version of a result about compact smooth manifolds with"
        },
        {
          "start": 398.8184,
          "end": 403.378,
          "text": "nonempty boundary. Later in the course we'll see why this boundary problem"
        },
        {
          "start": 403.3922,
          "end": 406.6735,
          "text": "and Brouwer's fixed point theorem appear side by side."
        },
        {
          "start": 407.8333,
          "end": 410.8447,
          "text": "Think about the information we needed to ask these questions."
        },
        {
          "start": 411.2635,
          "end": 414.7862,
          "text": "For the wind on a sphere, each point carried a tangent vector."
        },
        {
          "start": 415.1981,
          "end": 418.3657,
          "text": "For a motion of the disk, each point had a destination."
        },
        {
          "start": 418.7777,
          "end": 422.5276,
          "text": "Let's give each point something even simpler, just one real number."
        },
        {
          "start": 422.9396,
          "end": 426.7322,
          "text": "Picture the disk standing upright and measure the height of each point above"
        },
        {
          "start": 426.7464,
          "end": 431.3629,
          "text": "the floor. A horizontal plane picks out all the points at a chosen height."
        },
        {
          "start": 431.7748,
          "end": 434.8146,
          "text": "Now imagine making that same measurement on a sphere,"
        },
        {
          "start": 435.2123,
          "end": 437.201,
          "text": "and then on a surface with a hole through it."
        },
        {
          "start": 437.6129,
          "end": 441.4907,
          "text": "As the water rises, how much of the shape could you reconstruct just by"
        },
        {
          "start": 441.5049,
          "end": 442.7833,
          "text": "watching the waterline?"
        }
      ]
    },
    {
      "id": "04",
      "title": "Reading a torus",
      "src": "media/04.mp4",
      "captions": "media/04.vtt",
      "poster": "media/04.jpg",
      "duration": 506.2,
      "questions": [
        {
          "id": "q5",
          "prompt": "The water rises just past the lower saddle of the upright torus. How many waterline loops and connected wet regions are there now?",
          "options": [
            "One loop and one wet region.",
            "Two loops and two wet regions.",
            "Two loops and one wet region.",
            "One loop and two wet regions."
          ],
          "answer": 2,
          "feedback": [
            "The wet surface does stay connected. At the new height, however, a separate loop runs around each side of the tube.",
            "There are two loops. You can still walk from one to the other along the wet bottom of the ring without crossing a dry patch.",
            "The two loops form the boundary of one connected wet surface. The waterline records points at a single height, while the wet region includes every lower point as well.",
            "Trace the waterline around each side of the tube, then look below the waterline. The two sides are still joined at the bottom."
          ],
          "hint": "Trace a path at exactly the water level. Then allow yourself to walk below that level. Do the two rules give you the same paths?",
          "time": 198.7793
        }
      ],
      "cues": [
        {
          "start": 4.1,
          "end": 7.8642,
          "text": "We have put arrows on a sphere and moved points around a disk."
        },
        {
          "start": 8.283,
          "end": 10.8113,
          "text": "Let me give you a much simpler instrument this time."
        },
        {
          "start": 11.2233,
          "end": 12.4733,
          "text": "It does just one thing."
        },
        {
          "start": 12.8852,
          "end": 14.746,
          "text": "Touch it to a point on a surface,"
        },
        {
          "start": 15.0159,
          "end": 17.7858,
          "text": "and it tells you how high that point is above the floor."
        },
        {
          "start": 18.1977,
          "end": 22.4875,
          "text": "Imagine we can collect these readings, but we cannot see the whole surface"
        },
        {
          "start": 22.5017,
          "end": 25.3284,
          "text": "at once. Could we tell a sphere from a torus?"
        },
        {
          "start": 25.7403,
          "end": 29.7745,
          "text": "More interestingly, if I offered you the chance to watch just a few heights"
        },
        {
          "start": 29.7886,
          "end": 32.2887,
          "text": "very closely, which heights would you choose?"
        },
        {
          "start": 33.4333,
          "end": 34.6123,
          "text": "Start on a sphere."
        },
        {
          "start": 35.031,
          "end": 39.1788,
          "text": "At a point on the equator, you can head north and gain height immediately."
        },
        {
          "start": 39.5907,
          "end": 41.2526,
          "text": "Now stand at the very top."
        },
        {
          "start": 41.6646,
          "end": 43.9657,
          "text": "Whichever way you set off along the surface,"
        },
        {
          "start": 44.2782,
          "end": 46.0112,
          "text": "your path begins horizontally."
        },
        {
          "start": 46.4231,
          "end": 48.8805,
          "text": "Your height can certainly change as you walk,"
        },
        {
          "start": 49.1646,
          "end": 51.4089,
          "text": "but its initial rate of change is zero."
        },
        {
          "start": 51.8208,
          "end": 53.6816,
          "text": "The same thing happens at the bottom."
        },
        {
          "start": 54.0935,
          "end": 57.5595,
          "text": "These are the two critical points of this particular height function."
        },
        {
          "start": 57.9714,
          "end": 60.4998,
          "text": "The test involves every tangent direction."
        },
        {
          "start": 60.9117,
          "end": 64.5055,
          "text": "Walking east along the equator also keeps your height constant,"
        },
        {
          "start": 64.8748,
          "end": 68.71,
          "text": "but that single observation would never make your starting point critical."
        },
        {
          "start": 69.8667,
          "end": 72.6366,
          "text": "Now take a hollow tube, bend it into a ring,"
        },
        {
          "start": 72.9632,
          "end": 74.682,
          "text": "and think only about its surface."
        },
        {
          "start": 75.1007,
          "end": 79.0354,
          "text": "Stand the ring upright, like a wheel, so that you can look straight through"
        },
        {
          "start": 79.0496,
          "end": 81.3366,
          "text": "the hole. Keep that orientation."
        },
        {
          "start": 81.7485,
          "end": 83.865,
          "text": "It matters which way we measure height."
        },
        {
          "start": 84.2769,
          "end": 87.5582,
          "text": "The very bottom and the very top are easy to find."
        },
        {
          "start": 87.9701,
          "end": 91.2087,
          "text": "Look more carefully at the lower and upper edges of the hole."
        },
        {
          "start": 91.6206,
          "end": 95.5837,
          "text": "At each of those two points the tangent plane is horizontal as well."
        },
        {
          "start": 95.9957,
          "end": 99.5894,
          "text": "We have found four interesting places, at four different heights."
        },
        {
          "start": 100.0013,
          "end": 102.3167,
          "text": "Let us see what those extra two places do."
        },
        {
          "start": 103.4667,
          "end": 106.1229,
          "text": "Imagine lowering this surface into a tank."
        },
        {
          "start": 106.5417,
          "end": 110.0786,
          "text": "To keep the picture still, we will let the water rise instead."
        },
        {
          "start": 110.4905,
          "end": 112.0672,
          "text": "There are two things to watch."
        },
        {
          "start": 112.4792,
          "end": 115.9593,
          "text": "Right at the water level, draw a bright line on the surface."
        },
        {
          "start": 116.3712,
          "end": 120.036,
          "text": "That line consists of the points whose height equals the current water"
        },
        {
          "start": 120.0502,
          "end": 124.3115,
          "text": "level. Now give a different color to everything on the surface at or below"
        },
        {
          "start": 124.3257,
          "end": 128.2888,
          "text": "that height. We call this entire wet region a sublevel set."
        },
        {
          "start": 128.7007,
          "end": 131.5843,
          "text": "If I ask you to count loops, follow the bright line."
        },
        {
          "start": 131.9962,
          "end": 135.4621,
          "text": "If I ask where you can walk, use all of the colored surface."
        },
        {
          "start": 136.6,
          "end": 140.2363,
          "text": "With the water below the lowest point, the whole ring is dry."
        },
        {
          "start": 140.6551,
          "end": 142.729,
          "text": "Raise the level just past that minimum."
        },
        {
          "start": 143.1409,
          "end": 144.746,
          "text": "A little wet patch appears."
        },
        {
          "start": 145.158,
          "end": 149.121,
          "text": "You could cut out a small round piece of stretchable rubber and fit it over"
        },
        {
          "start": 149.1352,
          "end": 150.6977,
          "text": "that patch without tearing it."
        },
        {
          "start": 151.1097,
          "end": 153.979,
          "text": "That is the sense in which the wet surface is a disk."
        },
        {
          "start": 154.3909,
          "end": 156.7773,
          "text": "Its boundary is a single closed loop."
        },
        {
          "start": 157.1892,
          "end": 158.7801,
          "text": "Let the water rise some more."
        },
        {
          "start": 159.192,
          "end": 162.6012,
          "text": "The patch stretches around the tube, and the loop gets longer."
        },
        {
          "start": 163.0131,
          "end": 166.1522,
          "text": "At which moment would you first have to change your description of the"
        },
        {
          "start": 166.1665,
          "end": 166.6921,
          "text": "patch?"
        },
        {
          "start": 167.8333,
          "end": 170.1202,
          "text": "Stop just below the lower edge of the hole."
        },
        {
          "start": 170.539,
          "end": 174.3742,
          "text": "Trace the waterline around the back of the tube and all the way back to your"
        },
        {
          "start": 174.3885,
          "end": 178.2947,
          "text": "starting point. Now imagine that the water rises just a little,"
        },
        {
          "start": 178.6072,
          "end": 180.5958,
          "text": "far enough to pass that lower edge."
        },
        {
          "start": 181.0077,
          "end": 183.2663,
          "text": "Make two predictions before we go on."
        },
        {
          "start": 183.6782,
          "end": 186.6044,
          "text": "How many separate loops will you see at the new water level?"
        },
        {
          "start": 187.0163,
          "end": 190.1129,
          "text": "And how many connected pieces of wet surface will there be?"
        },
        {
          "start": 190.5248,
          "end": 195.0276,
          "text": "Try sketching both. Will the line split, will the wet surface split,"
        },
        {
          "start": 195.4254,
          "end": 198.0106,
          "text": "will both split, or will neither one split?"
        },
        {
          "start": 203.5333,
          "end": 204.7833,
          "text": "There are two loops now."
        },
        {
          "start": 205.2021,
          "end": 207.0629,
          "text": "One goes around the tube on the left,"
        },
        {
          "start": 207.4038,
          "end": 209.5487,
          "text": "and the other goes around the tube on the right."
        },
        {
          "start": 209.9606,
          "end": 213.8953,
          "text": "But choose a point on each loop and try to walk between them without getting"
        },
        {
          "start": 213.9095,
          "end": 217.901,
          "text": "dry. Go down one side, walk along the bottom of the ring,"
        },
        {
          "start": 218.1992,
          "end": 219.918,
          "text": "and come back up the other side."
        },
        {
          "start": 220.3299,
          "end": 221.097,
          "text": "You can do it."
        },
        {
          "start": 221.5089,
          "end": 223.7106,
          "text": "The wet surface is still connected."
        },
        {
          "start": 224.1225,
          "end": 228.5544,
          "text": "In fact, it is an annulus, like the curved wall of a short cylinder with"
        },
        {
          "start": 228.5685,
          "end": 233.0004,
          "text": "both ends open. Those two open ends account for the two boundary loops."
        },
        {
          "start": 234.1333,
          "end": 236.335,
          "text": "Why did the first change happen right there?"
        },
        {
          "start": 236.7538,
          "end": 240.2765,
          "text": "Put a fingertip at the lowest point on the inside rim of the hole."
        },
        {
          "start": 240.6885,
          "end": 242.6913,
          "text": "If you trace that rim to either side,"
        },
        {
          "start": 243.0606,
          "end": 247.1657,
          "text": "you climb. If you move over the tube toward the front or the back,"
        },
        {
          "start": 247.5777,
          "end": 249.6657,
          "text": "you descend. This is a saddle."
        },
        {
          "start": 250.0777,
          "end": 253.43,
          "text": "Like the top of the sphere, it has a horizontal tangent plane."
        },
        {
          "start": 253.8419,
          "end": 258.7424,
          "text": "Unlike the top, it has both higher and lower points arbitrarily close by."
        },
        {
          "start": 259.1544,
          "end": 263.2453,
          "text": "If you have met the graph of one variable squared minus another variable"
        },
        {
          "start": 263.2595,
          "end": 266.7964,
          "text": "squared, this is exactly the local picture to remember."
        },
        {
          "start": 267.9333,
          "end": 270.547,
          "text": "Here is a useful way to label the three pictures."
        },
        {
          "start": 270.9657,
          "end": 275.1135,
          "text": "Near a minimum, the two squares in the local height formula both come with"
        },
        {
          "start": 275.1277,
          "end": 278.906,
          "text": "plus signs. At the saddle, one sign is negative."
        },
        {
          "start": 279.318,
          "end": 281.5339,
          "text": "Near a maximum, both are negative."
        },
        {
          "start": 281.9458,
          "end": 284.9146,
          "text": "The number of negative squares is called the index."
        },
        {
          "start": 285.3265,
          "end": 288.3521,
          "text": "So on our surface the three possibilities are zero,"
        },
        {
          "start": 288.7356,
          "end": 293.21,
          "text": "one, and two. We are using the fact that each critical point here is"
        },
        {
          "start": 293.2242,
          "end": 296.5623,
          "text": "nondegenerate, meaning the Hessian there is invertible."
        },
        {
          "start": 296.9742,
          "end": 300.9941,
          "text": "A smooth function with that property at every critical point is called a"
        },
        {
          "start": 301.0083,
          "end": 301.9032,
          "text": "Morse function."
        },
        {
          "start": 303.0333,
          "end": 304.4254,
          "text": "Let us go back to the tank."
        },
        {
          "start": 304.8441,
          "end": 307.0174,
          "text": "The water is now halfway up the ring."
        },
        {
          "start": 307.4294,
          "end": 311.2646,
          "text": "This time watch the dry part as the water approaches the upper edge of the"
        },
        {
          "start": 311.2788,
          "end": 316.1083,
          "text": "hole. Just above that edge, only a cap at the very top remains dry."
        },
        {
          "start": 316.5202,
          "end": 317.7702,
          "text": "What shape is that cap?"
        },
        {
          "start": 318.1822,
          "end": 322.9549,
          "text": "It is a disk, very much like our first little wet patch turned upside down."
        },
        {
          "start": 323.3669,
          "end": 324.901,
          "text": "Its outline is one loop."
        },
        {
          "start": 325.3129,
          "end": 328.9208,
          "text": "So the two waterlines we saw a moment ago have joined into one."
        },
        {
          "start": 329.3327,
          "end": 332.9691,
          "text": "The wet surface is now a torus with an open disk removed."
        },
        {
          "start": 334.1,
          "end": 335.35,
          "text": "Here is a small trap."
        },
        {
          "start": 335.7688,
          "end": 338.3966,
          "text": "Suppose I showed you just one loop of waterline,"
        },
        {
          "start": 338.6807,
          "end": 339.8739,
          "text": "with everything else hidden."
        },
        {
          "start": 340.2858,
          "end": 342.5017,
          "text": "Could you tell whether the wet surface was a disk?"
        },
        {
          "start": 342.9136,
          "end": 346.2375,
          "text": "Think about the two pictures on either side of our experiment."
        },
        {
          "start": 346.6494,
          "end": 349.4335,
          "text": "Near the bottom we had one loop surrounding a disk."
        },
        {
          "start": 349.8455,
          "end": 353.0983,
          "text": "Near the top we have one loop surrounding the last dry cap,"
        },
        {
          "start": 353.5386,
          "end": 355.996,
          "text": "and practically the entire torus is wet."
        },
        {
          "start": 356.408,
          "end": 358.6949,
          "text": "The boundary alone misses that difference."
        },
        {
          "start": 359.1068,
          "end": 363.8795,
          "text": "When the water finally passes the maximum, the last cap fills in and there"
        },
        {
          "start": 363.8938,
          "end": 365.7972,
          "text": "is no waterline left at all."
        },
        {
          "start": 366.9333,
          "end": 368.922,
          "text": "Now answer the question we started with."
        },
        {
          "start": 369.3407,
          "end": 372.5225,
          "text": "Where would you spend your time if you could take only a few measurements?"
        },
        {
          "start": 372.9345,
          "end": 375.9458,
          "text": "I would look just below and just above each critical height."
        },
        {
          "start": 376.3577,
          "end": 379.3549,
          "text": "In the five open ranges that these four heights separate,"
        },
        {
          "start": 379.7385,
          "end": 383.2754,
          "text": "the loop counts are zero, one, two, one,"
        },
        {
          "start": 383.6447,
          "end": 386.4572,
          "text": "and zero. At the precise height of a saddle,"
        },
        {
          "start": 386.7697,
          "end": 391.1873,
          "text": "the waterline pinches. That is why our count compares nearby levels on the"
        },
        {
          "start": 391.2015,
          "end": 395.5197,
          "text": "two sides. The four critical heights are features of this example."
        },
        {
          "start": 395.9316,
          "end": 400.1362,
          "text": "Change the surface or the height function, and the list can change."
        },
        {
          "start": 401.2667,
          "end": 403.5678,
          "text": "So why can we skip all those other heights?"
        },
        {
          "start": 403.9865,
          "end": 406.8417,
          "text": "Here is the first Morse theorem in the setting we need."
        },
        {
          "start": 407.2536,
          "end": 409.3275,
          "text": "Take a Morse function and two heights."
        },
        {
          "start": 409.7394,
          "end": 412.0831,
          "text": "Assume the part of the surface between them,"
        },
        {
          "start": 412.4098,
          "end": 414.853,
          "text": "including both ends, is compact."
        },
        {
          "start": 415.265,
          "end": 418.3757,
          "text": "If the entire interval contains no critical value,"
        },
        {
          "start": 418.7025,
          "end": 421.657,
          "text": "the sublevel sets at its two ends are diffeomorphic."
        },
        {
          "start": 422.069,
          "end": 426.1598,
          "text": "In other words, there is a smooth way to match the two regions point for"
        },
        {
          "start": 426.174,
          "end": 428.3189,
          "text": "point, with a smooth inverse."
        },
        {
          "start": 428.7309,
          "end": 430.7053,
          "text": "Their areas can be quite different."
        },
        {
          "start": 431.1172,
          "end": 434.8672,
          "text": "It is their smooth structure that survives the change in water level."
        },
        {
          "start": 436.0,
          "end": 440.6307,
          "text": "Now take a compact band containing exactly one critical point of our Morse"
        },
        {
          "start": 440.6449,
          "end": 443.7983,
          "text": "function, with its height strictly between the two ends."
        },
        {
          "start": 444.217,
          "end": 448.3932,
          "text": "The second Morse theorem describes the change by attaching a handle whose"
        },
        {
          "start": 448.4216,
          "end": 450.5239,
          "text": "index is the index of that point."
        },
        {
          "start": 450.9358,
          "end": 454.4017,
          "text": "For a saddle on a surface, picture a rectangular strip."
        },
        {
          "start": 454.8136,
          "end": 459.2312,
          "text": "Glue two opposite short ends of the strip to small arcs of the old boundary."
        },
        {
          "start": 459.6432,
          "end": 462.2568,
          "text": "The long sides become part of the new boundary."
        },
        {
          "start": 462.6687,
          "end": 466.2767,
          "text": "You can see why it matters exactly where those short ends land."
        },
        {
          "start": 466.6886,
          "end": 470.0977,
          "text": "Keep this strip in mind as we revisit the two saddles."
        },
        {
          "start": 471.2333,
          "end": 475.239,
          "text": "For the lower saddle, both ends of the strip land on the same boundary"
        },
        {
          "start": 475.2532,
          "end": 476.347,
          "text": "circle of the disk."
        },
        {
          "start": 476.7657,
          "end": 481.1123,
          "text": "In this example the strip is untwisted, and the result is the annulus we"
        },
        {
          "start": 481.1265,
          "end": 486.1975,
          "text": "saw. For the upper saddle, the ends land on two different boundary circles."
        },
        {
          "start": 486.6095,
          "end": 489.351,
          "text": "Attaching the strip joins those circles into one."
        },
        {
          "start": 489.7629,
          "end": 492.3623,
          "text": "Finally a disk caps the remaining boundary."
        },
        {
          "start": 492.7742,
          "end": 494.8765,
          "text": "We have recovered the torus from a disk,"
        },
        {
          "start": 495.0327,
          "end": 496.6521,
          "text": "two strips, and a cap."
        },
        {
          "start": 497.064,
          "end": 498.9106,
          "text": "That is the appeal of Morse theory."
        },
        {
          "start": 499.3225,
          "end": 503.1152,
          "text": "Local information from calculus tells us where to look for the steps in a"
        },
        {
          "start": 503.1294,
          "end": 504.3083,
          "text": "global construction."
        }
      ]
    },
    {
      "id": "05",
      "title": "A final challenge",
      "src": "media/05.mp4",
      "captions": "media/05.vtt",
      "poster": "media/05.jpg",
      "duration": 149.16666666666666,
      "questions": [
        {
          "id": "q6",
          "prompt": "Send each point of the unit sphere to its opposite point. Does this map have a fixed point, and does either theorem rule it out?",
          "options": [
            "No fixed point. Both theorems remain valid.",
            "The center is fixed by Brouwer’s theorem.",
            "No fixed point. This contradicts the hairy ball theorem.",
            "No fixed point. This contradicts Brouwer’s theorem."
          ],
          "answer": 0,
          "feedback": [
            "Every point goes to the opposite end of a diameter. The sphere omits the interior required for the closed ball, and the map assigns a destination rather than a tangent vector.",
            "The center belongs to the solid ball but lies off the unit sphere. It cannot serve as a fixed point of a map defined only on the sphere.",
            "The hairy ball theorem concerns continuous tangent vector fields. The displacement to the opposite point goes along a diameter, perpendicular to the tangent plane.",
            "Brouwer’s theorem applies to a continuous self-map of the closed ball. The domain here is only its boundary sphere."
          ],
          "hint": "Check two things separately. Which points belong to the domain? What kind of object does each point receive?",
          "time": 71.898
        }
      ],
      "cues": [
        {
          "start": 4.1,
          "end": 6.8841,
          "text": "Take a step back and look at our three experiments."
        },
        {
          "start": 7.3028,
          "end": 10.3284,
          "text": "At each point of the sphere we chose a tangent vector."
        },
        {
          "start": 10.7403,
          "end": 14.7034,
          "text": "The question was whether a continuous choice could avoid the zero vector"
        },
        {
          "start": 14.7176,
          "end": 19.1068,
          "text": "everywhere. At each point of the closed disk we chose a destination in that"
        },
        {
          "start": 19.121,
          "end": 23.4818,
          "text": "disk. We asked whether a continuous choice could move every point."
        },
        {
          "start": 23.8938,
          "end": 26.1097,
          "text": "On the torus we assigned a real number,"
        },
        {
          "start": 26.2517,
          "end": 30.0585,
          "text": "the height. We watched how the region below a given height changed."
        },
        {
          "start": 30.4705,
          "end": 34.9449,
          "text": "Before reaching for a theorem, try asking this very ordinary question."
        },
        {
          "start": 35.3568,
          "end": 38.0557,
          "text": "What kind of object is being assigned to each point?"
        },
        {
          "start": 39.2,
          "end": 41.4585,
          "text": "Let us try that question on a fresh picture."
        },
        {
          "start": 41.8773,
          "end": 43.7665,
          "text": "Take a sphere centered at the origin."
        },
        {
          "start": 44.1784,
          "end": 47.275,
          "text": "Pick a point, draw a straight line through the center,"
        },
        {
          "start": 47.5449,
          "end": 50.2153,
          "text": "and mark where the line comes out on the other side."
        },
        {
          "start": 50.6273,
          "end": 53.2835,
          "text": "Assign that opposite point to the one you chose."
        },
        {
          "start": 53.6955,
          "end": 56.7636,
          "text": "This gives a continuous map from the sphere to itself."
        },
        {
          "start": 57.1756,
          "end": 59.9454,
          "text": "Take a moment to decide whether it has a fixed point."
        },
        {
          "start": 60.3574,
          "end": 64.3915,
          "text": "Then look back at the hairy ball theorem and the fixed point theorem for a"
        },
        {
          "start": 64.4057,
          "end": 67.4597,
          "text": "closed ball. Does your answer contradict either of them?"
        },
        {
          "start": 67.8716,
          "end": 71.1102,
          "text": "Which hypothesis or object matters in each case?"
        },
        {
          "start": 76.6667,
          "end": 79.3797,
          "text": "Every point lands at the other end of a diameter,"
        },
        {
          "start": 79.7775,
          "end": 81.3116,
          "text": "so there is no fixed point."
        },
        {
          "start": 81.7303,
          "end": 84.3866,
          "text": "For the fixed point theorem, check the domain."
        },
        {
          "start": 84.7985,
          "end": 87.0002,
          "text": "We used only the surface of the sphere."
        },
        {
          "start": 87.4121,
          "end": 91.2332,
          "text": "The theorem concerns a closed ball, including its interior."
        },
        {
          "start": 91.6451,
          "end": 95.6365,
          "text": "If we extend the same rule of sending a position to its negative throughout"
        },
        {
          "start": 95.6507,
          "end": 97.5825,
          "text": "the ball, the center stays put."
        },
        {
          "start": 97.9945,
          "end": 99.8269,
          "text": "And what about the hairy ball theorem?"
        },
        {
          "start": 100.2388,
          "end": 102.4121,
          "text": "An opposite point is a destination."
        },
        {
          "start": 102.824,
          "end": 105.9632,
          "text": "Even if you draw the displacement arrow to that destination,"
        },
        {
          "start": 106.29,
          "end": 110.5087,
          "text": "it points straight through the sphere, perpendicular to the tangent plane."
        },
        {
          "start": 110.9207,
          "end": 112.611,
          "text": "Neither theorem is in trouble."
        },
        {
          "start": 113.7667,
          "end": 118.3689,
          "text": "All three experiments relied on our ability to recognize a smooth surface."
        },
        {
          "start": 118.7877,
          "end": 121.0888,
          "text": "We could see it sitting in ordinary space."
        },
        {
          "start": 121.5007,
          "end": 125.9042,
          "text": "Next time, imagine giving two people different maps of the same patch of"
        },
        {
          "start": 125.9184,
          "end": 130.478,
          "text": "that surface. One person writes down a function using her coordinates and"
        },
        {
          "start": 130.4922,
          "end": 131.7707,
          "text": "checks that it is smooth."
        },
        {
          "start": 132.1826,
          "end": 134.2706,
          "text": "The other uses his own coordinates."
        },
        {
          "start": 134.6826,
          "end": 136.0604,
          "text": "What makes their answers agree?"
        },
        {
          "start": 136.4723,
          "end": 140.3928,
          "text": "That question will bring us to coordinate charts and smooth structures."
        },
        {
          "start": 140.8047,
          "end": 143.3615,
          "text": "For now, keep the three pictures in mind."
        },
        {
          "start": 143.7735,
          "end": 147.282,
          "text": "They give us a reason to care about the calculus we are about to build."
        }
      ]
    }
  ]
};

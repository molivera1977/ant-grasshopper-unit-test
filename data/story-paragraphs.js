/* ═══════════════════════════════════════════════════════
   THE ANT AND THE GRASSHOPPER — where each piece of the play sits on the page pictures (story-audio.js
   draws the 🔊). Same design as Dollars and Sense and Animal Adaptations (Marcos 11/3: "Is there any way to
   have the story read aloud from the picture like putting a speaker next to each paragraph?" … "For my
   lower kids, they would be needed on both the review and test" … "i dont want to record them. Why can't you?").
   The play's words are NOT in this file or anywhere on the site (never a whole Wonders story in a
   file). When a student taps 🔊, their own browser reads the words off the picture (ocr/, Tesseract)
   and the device's voice says them, the way a screen reader would.
   box   = [left, top, right, bottom] in pixels of the 858 × 1118 page picture (pages 132–135, from the
           pictures Marcos sent 11/29, resized to Animal Adaptations' size); a piece that runs on under
           another part of the page has two boxes (both light up while it is read)
   side  = which side of the picture its 🔊 sits on (L = left, R = right)
   start = the first words, so a person (and the checks) can name the piece
   One piece = one character's lines or one stage direction, as the play prints them.
   Boxes found 12/7 with the Mac's text reader (Vision) line by line, then grouped by piece. Left out:
   the hand-lettered title (the reader cannot read it), the illustrator's name, and the "Scene I" /
   "Scene II" headings (the voice would say "Scene eye"; one word cannot be swapped for one heading
   without changing every "I" in the play — STORY_SAY is one word for one word).
   Same file in ant-grasshopper-review and ant-grasshopper-unit-test (keep the copies the same).
═══════════════════════════════════════════════════════ */
window.STORY_PICTURE = { w: 858, h: 1118 };

window.STORY_PARAGRAPHS = [
  { id:'132-1', page:132, side:'L', start:'Essential Question', box:[[78,846,342,880],[128,901,493,1042]] },   // two boxes: the red ? beside it is not read

  { id:'133-1', page:133, side:'L', start:'SETTING (the scroll)', box:[[136,136,306,247]] },
  { id:'133-2', page:133, side:'L', start:'CHARACTERS (the scroll)', box:[[122,252,306,401]] },
  { id:'133-3', page:133, side:'R', start:'(It is raining heavily', box:[[364,116,831,179]] },
  { id:'133-4', page:133, side:'R', start:'TERMITE: (Happily) Yipes!', box:[[364,191,831,452]] },
  { id:'133-5', page:133, side:'R', start:'(An army of ants march in', box:[[364,462,818,528],[144,526,482,558]] },
  { id:'133-6', page:133, side:'L', start:'ANT: (In a loud voice) Company, halt!', box:[[146,574,692,606]] },
  { id:'133-7', page:133, side:'L', start:'GRASSHOPPER: (Stretching and yawning)', box:[[144,619,806,716]] },

  { id:'134-1', page:134, side:'L', start:'ANT: (Looking annoyed)', box:[[32,52,722,116]] },
  { id:'134-2', page:134, side:'L', start:'(Ant stands at attention', box:[[30,130,718,194]] },
  { id:'134-3', page:134, side:'L', start:'ANT: Rain, Grasshopper!', box:[[30,210,726,273]] },
  { id:'134-4', page:134, side:'L', start:'GRASSHOPPER: (Smiling then scratching his head)', box:[[32,288,618,320]] },
  { id:'134-5', page:134, side:'L', start:'ANT: (Sighing)', box:[[32,334,726,400]] },
  { id:'134-6', page:134, side:'L', start:'GRASSHOPPER: (Laughing)', box:[[30,410,748,540]] },
  { id:'134-7', page:134, side:'L', start:'ANT: (Shaking his head', box:[[30,554,734,683]] },
  { id:'134-8', page:134, side:'L', start:'(The ants march off', box:[[30,696,558,728]] },
  { id:'134-9', page:134, side:'L', start:'(It is a few months later', box:[[30,800,498,928]] },

  { id:'135-1', page:135, side:'L', start:'GRASSHOPPER: (Nervously)', box:[[100,56,752,182]] },
  { id:'135-2', page:135, side:'L', start:'(Ant tries to close the door', box:[[100,196,696,228]] },
  { id:'135-3', page:135, side:'L', start:'GRASSHOPPER: (Begging wildly)', box:[[100,242,775,306]] },
  { id:'135-4', page:135, side:'L', start:'ANT: (After a pause)', box:[[100,322,764,480]] },
  { id:'135-5', page:135, side:'L', start:'(Grasshopper walks slowly away', box:[[100,494,684,528]] },
  { id:'135-6', page:135, side:'L', start:'TERMITE: Although Ant has done a good deed', box:[[100,540,784,638]] },
  { id:'135-7', page:135, side:'R', start:'Summarize', box:[[492,692,788,899]] },
];

/* How the voice should say a word the picture shows, when the device voice gets it wrong
   (one word for one word, so the highlight stays on the right word). */
window.STORY_SAY = {};   // none needed yet; add one only after hearing the voice get a word wrong

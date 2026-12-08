/* ═══════════════════════════════════════════════════════
   THE ANT AND THE GRASSHOPPER — TEST QUESTION BANKS (built 2026-12-07)
   Written new for this year's class (Marcos 10/21: never last year's test or review).
   Same words and same parts of the play as the review, with different sentences
   and stems. Every item is as hard as its review item: the review and the test are
   matching forms (Marcos 11/3: the easiest-to-hardest rule is for math; a reading review
   matches its test). tools/check-banks.js checks it: vocabulary and CLOZE choices are the
   same kind of word as the answer, and the play questions use real details from the
   wrong part of the play as wrong answers.
   As with Animal Adaptations (Marcos 11/17): all 24 vocab words on every form.
     VOCAB_BANK  24 items, each word once, NEW: 12 Used Right + 12 Endings, the review Set 1's kinds,
                 no sentence copied from the review
     COMP_BANK   P01–P10 play details (in the play's own words) · P11–P20 Part A / Part B pairs
     CLOZE_BANK  C01–C24 (same word and choices per id on every form; new sentence)
   answer = index into choices (choices are shuffled at run time).
   page = the story page (132–135) the story panel opens to.
   The teacher dashboard reads this file (REVIEW_FILES) — keep ids stable.
═══════════════════════════════════════════════════════ */

/* Vocabulary: the Vocab Practice's two kinds, with four choices. Used Right: four sentences, one uses the
   word the right way. Endings: the start of a sentence with the word underlined, and four endings, one
   that fits what the word means. */
function agUsedRight(word) { return `Which sentence uses <b>${word}</b> the right way?`; }
function agEnding(stem, word) {
  const underlined = stem.replace(new RegExp('\\b' + word + '\\b', 'i'), m => `<u>${m}</u>`);
  // the hidden period: the voice stops after the blank before "Which ending…" (Marcos 11/3, Dollars and Sense);
  // the question sits on its own line with space above it
  return `${underlined} __________<span class="say-stop" style="display:none">.</span> <span class="end-ask" style="display:block;margin-top:0.75em">Which ending makes the most sense?</span>`;
}

window.VOCAB_BANK = [
  /* ── USED RIGHT: WHICH SENTENCE USES THE WORD THE RIGHT WAY? (the 12 odd-numbered words) ── */
  { id:"V01", q:agUsedRight("familiar"), choices:["The familiar city was brand-new to me on my first visit.", "The familiar is a large gray bird that lives by the sea.", "I knew the familiar tune as soon as the band began to play.", "We built a tall familiar out of blocks and knocked it down."], answer:2 },
  { id:"V03", q:agUsedRight("halt"), choices:["Please halt your milk into a glass and put it in the fridge.", "My halt is purple with white stripes, and I wear it in winter.", "The rocket will halt up into space at full speed tonight.", "At the edge of the creek, the pony had to halt and wait."], answer:3 },
  { id:"V05", q:agUsedRight("annoyed"), choices:["A buzzing fly circled Grandpa’s head until he felt annoyed.", "The annoyed girl laughed happily and clapped at the funny show.", "We picked ripe, red annoyed from the apple tree in the yard.", "An annoyed is a soft, fluffy pillow you put on your bed."], answer:0 },
  { id:"V07", q:agUsedRight("stand at attention"), choices:["To stand at attention, we lie flat on the floor and rest.", "The soldiers stand at attention while the band plays.", "I stand at attention my homework before I put it away.", "Snakes stand at attention when they curl up to sleep in the sun."], answer:1 },
  { id:"V09", q:agUsedRight("tense"), choices:["The tense baby slept peacefully all night without waking.", "We built a big tense in the backyard and slept in it.", "Eli felt tense as the roller coaster slowly climbed the hill.", "Tense is my favorite flavor of ice cream with sprinkles."], answer:2 },
  { id:"V11", q:agUsedRight("toil"), choices:["Toil is a soft, fuzzy blanket that keeps you warm at night.", "Playing video games on the couch all day is very hard toil.", "My toil is a red wagon that I pull my brother around in.", "Building the new barn took days of toil from the whole town."], answer:3 },
  { id:"V13", q:agUsedRight("carefree"), choices:["The carefree twins chased bubbles across the lawn all day.", "The carefree man worried and fretted every single minute.", "I wear carefree on my feet when I go out to play in snow.", "Carefree is a loud alarm clock that wakes me up for school."], answer:0 },
  { id:"V15", q:agUsedRight("regret"), choices:["I regret the ball over the fence and into the neighbor’s yard.", "Nina will regret staying up late when she is sleepy tomorrow.", "We regret fluffy pancakes with syrup for breakfast on Sunday.", "Frogs regret in the pond and sit on lily pads all summer."], answer:1 },
  { id:"V17", q:agUsedRight("wonder"), choices:["I wonder the dishes after dinner and put them in the cupboard.", "Wonder your shoes and tie them tight before you go out to play.", "When it snowed in May, we began to wonder what was going on.", "The dog will wonder the ball back to me every time I throw it."], answer:2 },
  { id:"V19", q:agUsedRight("selfish"), choices:["The selfish boy gave all of his toys away to his friends.", "I drank a tall glass of cold selfish with my sandwich.", "The selfish is a long river that flows down to the ocean.", "Kai acted selfish by keeping the only swing to himself."], answer:3 },
  { id:"V21", q:agUsedRight("situation"), choices:["Our tent leaked in the rain, so we had a soggy situation.", "My situation barks at the mailman every morning at our door.", "I painted the situation blue and hung it on my bedroom wall.", "The situation is a kind of sandwich with turkey and cheese."], answer:0 },
  { id:"V23", q:agUsedRight("cranky"), choices:["The cranky puppy wagged its tail and happily licked everyone.", "The cranky bus driver frowned and grumbled at the noisy kids.", "I ate a sweet, juicy cranky for dessert after dinner.", "Cranky is a tall green tree that grows in the forest."], answer:1 },
  /* ── ENDINGS: WHICH ENDING MAKES THE MOST SENSE? (the 12 even-numbered words) ── */
  { id:"V26", q:agEnding("After a long week, Mom likes to lounge", "lounge"), choices:["by scrubbing every floor in the house.", "while she runs a long race in the city.", "on the porch swing with a cold drink.", "on top of the car while she drives."], answer:2 },
  { id:"V28", q:agEnding("A huge commotion broke out on the field when", "commotion"), choices:["everyone sat quietly in their seats.", "the players lay down for a quiet nap.", "the field was empty and no one came.", "a loose dog ran out and stole the ball."], answer:3 },
  { id:"V30", q:agEnding("Ty didn’t notice the slippery spot by the sink, so he", "notice"), choices:["slipped and almost fell on the floor.", "stepped carefully around the puddle.", "pointed it out to everyone in the room.", "mopped up the water with a towel."], answer:0 },
  { id:"V32", q:agEnding("When her favorite show ended, Grace began to sigh", "sigh"), choices:["and jumped for joy around the room.", "because she wished it had lasted longer.", "like a dog howling at the full moon.", "and turned the TV up so she could hear."], answer:1 },
  { id:"V34", q:agEnding("Folding paper planes is Luis’s specialty, and the planes he makes", "specialty"), choices:["crash as soon as they leave his hand.", "are never folded because he can’t fold.", "soar the longest at every contest.", "are made of rocks and cannot fly."], answer:2 },
  { id:"V36", q:agEnding("Rosa got frustrated when her tablet", "frustrated"), choices:["worked perfectly all day long.", "played her favorite song for her.", "won a prize at the school fair.", "kept freezing and shutting off."], answer:3 },
  { id:"V38", q:agEnding("With a never-give-up attitude, Ella", "attitude"), choices:["kept trying the hard math problem.", "gave up before she even started.", "said that everything was impossible.", "hid under the table until math ended."], answer:0 },
  { id:"V40", q:agEnding("Feeling energetic after breakfast, the kids", "energetic"), choices:["fell back asleep until lunchtime.", "raced each other to the playground.", "sat still on the couch all morning.", "were too tired to move a finger."], answer:1 },
  { id:"V42", q:agEnding("The flowers will suffer if", "suffer"), choices:["they get warm sunshine and gentle rain.", "we take good care of them every day.", "no one waters them during the hot summer.", "they are planted in rich, dark soil."], answer:2 },
  { id:"V44", q:agEnding("The night before our camping trip, Dad wanted to prepare, so he", "prepare"), choices:["packed nothing at all and fell asleep.", "stayed home and skipped the trip.", "threw the tent in the trash can.", "packed the tent, food, and sleeping bags."], answer:3 },
  { id:"V46", q:agEnding("Our class did a good deed when we", "deed"), choices:["made cards for the kids in the hospital.", "left our trash all over the park.", "cut in front of others in the lunch line.", "broke every one of the classroom rules."], answer:0 },
  { id:"V48", q:agEnding("When I asked Grandma for advice about my loose tooth, she said", "advice"), choices:["that her favorite color is purple.", "to wiggle it gently with my tongue.", "that it was raining outside today.", "nothing at all and kept reading."], answer:1 },
];

window.COMP_BANK = [
  /* ── PART I: PLAY DETAILS (the play's own words) ──────────── */
  { id:"P01", page:133, lvl:1, trap:3, q:"Termite welcomes the audience to what place? (page 133)", choices:["the great plains of Africa","Ant’s home","the neighborhood","a dusty, dry field"], answer:0 },
  { id:"P02", page:133, lvl:1, trap:3, q:"How does Termite feel at the start of the play? (page 133)", choices:["happy","nervous","annoyed","frustrated"], answer:0 },
  { id:"P03", page:133, lvl:1, trap:3, q:"What does Grasshopper ask right after he hears the ants’ feet? (page 133)", choices:["“What’s all the commotion?”","“Huh?”","“Can you believe how hot it is?”","“Company, halt!”"], answer:0 },
  { id:"P04", page:134, lvl:2, trap:0, q:"One of Ant’s lines begins with “(Sighing),” and one of Grasshopper’s lines begins with “(Laughing).” What do the words “Sighing” and “Laughing” do? (page 134)", choices:["They tell how a character acts or speaks.","They are words the characters say out loud.","They tell the name of the next scene.","They are the narrator’s words."], answer:0 },
  { id:"P05", page:134, lvl:1, trap:3, q:"How does Grasshopper get up after Ant asks what falls from the sky? (page 134)", choices:["He sleepily rises and stands next to Ant.","He quickly grabs the door.","He walks slowly away.","He marches in with the ants."], answer:0 },
  { id:"P06", page:134, lvl:1, trap:2, q:"Ant says Grasshopper lies there “without a care for __________.” Which words go in the blank? (page 134)", choices:["the future","the rain","the audience","his breakfast"], answer:0 },
  { id:"P07", page:134, lvl:1, trap:3, q:"Ant tells Grasshopper he will soon wish for something. What will Grasshopper wish? (page 134)", choices:["that he had been more energetic","that he had napped more","that he had been less tense","that he had a new specialty"], answer:0 },
  { id:"P08", page:134, lvl:1, trap:2, q:"When does Scene II take place? (page 134)", choices:["a few months later","during the rainy season","while Grasshopper is napping","one year earlier"], answer:0 },
  { id:"P09", page:135, lvl:1, trap:3, q:"How does Grasshopper beg Ant for water? (page 135)", choices:["wildly","sleepily","happily","lazily"], answer:0 },
  { id:"P10", page:135, lvl:1, trap:2, q:"What is Grasshopper’s problem in Scene II? (page 135)", choices:["He cannot find any water.","He is too wet from the rain.","He lost his old friend.","He is late for school."], answer:0 },
  /* ── PART II: PART A / PART B ────────────────────────────────────── */
  { id:"P11", page:134, lvl:3, trap:0, q:"Part A: What is the theme of the play? (page 134)", choices:["Plan ahead so you will have what you need later.","It is fun to play in the rain.","Ants and grasshoppers can never be friends.","Napping makes you strong."], answer:0 },
  { id:"P12", page:134, lvl:2, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“You should be collecting water for a time when it is unavailable.”","“You’re much too tense.”","“Huh?”","“He looks at the sky.”"], answer:0 },
  { id:"P13", page:134, lvl:3, trap:0, q:"Part A: What does Grasshopper think about Ant’s hard work in Scene I? (page 134)", choices:["He thinks Ant works too hard and should rest.","He thinks Ant should work even harder.","He wants to work with the ants.","He is thankful for Ant’s hard work."], answer:0 },
  { id:"P14", page:134, lvl:2, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“Stop working so hard all the time!”","“Rain, Grasshopper!”","“The ants march off as Grasshopper continues to laugh.”","“Grasshopper, have you noticed what falls from the sky above you?”"], answer:0 },
  { id:"P15", page:135, lvl:3, trap:0, q:"Part A: Why does Ant try to close the door on Grasshopper? (page 135)", choices:["Ant warned Grasshopper, and Grasshopper did not listen.","Ant is afraid of Grasshopper.","Ant wants to take a nap.","Ant does not know who is at the door."], answer:0 },
  { id:"P16", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“I warned you that this time would come.”","“Boy, can you believe how hot it is?”","“Grasshopper walks slowly away.”","“Termite watches him go.”"], answer:0 },
  { id:"P17", page:134, lvl:3, trap:0, q:"Part A: How has Grasshopper changed by the start of Scene II? (page 134)", choices:["He has become weak because he has no water.","He has become strong and healthy.","He has learned to collect water.","He has become the leader of the ants."], answer:0 },
  { id:"P18", page:134, lvl:3, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“Grasshopper, appearing weak and sickly, knocks on Ant’s door.”","“Ant, seeming strong and healthy, opens the door.”","“You need to relax!”","“Instead, you lie here without a care for the future.”"], answer:0 },
  { id:"P19", page:135, lvl:3, trap:0, q:"Part A: What does Termite help the audience understand at the end of the play? (page 135)", choices:["Ant was kind, but Grasshopper still has a problem.","Grasshopper found plenty of water.","Ant and Grasshopper are no longer friends.","The rainy season has come back."], answer:0 },
  { id:"P20", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“Although Ant has done a good deed, tired, cranky Grasshopper must still search for water.”","“PLEASE, Ant! I am so thirsty!”","“Hi there, pal . . . I was in the neighborhood.”","“Ant tries to close the door, but Grasshopper quickly grabs it.”"], answer:0 },
];

window.COMP_PAIRS = [['P11','P12'], ['P13','P14'], ['P15','P16'], ['P17','P18'], ['P19','P20']];

window.CLOZE_BANK = [
  { id:"C01", q:"That story sounds __________ because our teacher read it to us last year.", choices:["familiar","selfish","tense"], answer:0 },
  { id:"C02", q:"Our cat likes to __________ on the sunny windowsill all afternoon.", choices:["sigh","lounge","prepare"], answer:1 },
  { id:"C03", q:"A moose stepped onto the trail, so the hikers had to __________ and wait for it to pass.", choices:["wonder","suffer","halt"], answer:2 },
  { id:"C04", q:"When the class hamster escaped, there was a loud __________ as everyone tried to catch it.", choices:["commotion","advice","attitude"], answer:0 },
  { id:"C05", q:"The teacher looked __________ when the same student kept tapping his pencil during the test.", choices:["energetic","annoyed","familiar"], answer:1 },
  { id:"C06", q:"Look up, and you might __________ a hawk circling over the field.", choices:["lounge","halt","notice"], answer:2 },
  { id:"C07", q:"Before the parade starts, the band members __________ in neat rows.", choices:["stand at attention","wonder","suffer"], answer:0 },
  { id:"C08", q:"I heard my brother let out a loud __________ when Mom said it was time to clean his room.", choices:["prepare","sigh","halt"], answer:1 },
  { id:"C09", q:"Waiting for the doctor made me feel __________, so I squeezed Mom’s hand.", choices:["advice","deed","tense"], answer:2 },
  { id:"C10", q:"Tacos are Dad’s __________, and he makes them better than anyone.", choices:["specialty","situation","commotion"], answer:0 },
  { id:"C11", q:"Digging the new pond by hand took hours of hot, sweaty __________.", choices:["deed","toil","advice"], answer:1 },
  { id:"C12", q:"The baby got __________ when she couldn’t reach her toy on the shelf.", choices:["energetic","carefree","frustrated"], answer:2 },
  { id:"C13", q:"With no homework for the weekend, Lily felt __________ as she rode her bike to the park.", choices:["carefree","annoyed","tense"], answer:0 },
  { id:"C14", q:"Coach said a good __________ is just as important as being fast.", choices:["situation","attitude","specialty"], answer:1 },
  { id:"C15", q:"I __________ not saying goodbye to my friend before she moved away.", choices:["notice","lounge","regret"], answer:2 },
  { id:"C16", q:"The __________ toddler ran laps around the living room all morning.", choices:["energetic","selfish","familiar"], answer:0 },
  { id:"C17", q:"The new student made me __________ where she lived before she moved here.", choices:["halt","wonder","lounge"], answer:1 },
  { id:"C18", q:"Fish can __________ from sickness when their tank water gets too dirty.", choices:["prepare","notice","suffer"], answer:2 },
  { id:"C19", q:"Sharing your markers is kind, but hiding them so no one else can use them is __________.", choices:["selfish","energetic","cranky"], answer:0 },
  { id:"C20", q:"The team practiced every day to __________ for the big game.", choices:["suffer","prepare","wonder"], answer:1 },
  { id:"C21", q:"Missing the bus was a tricky __________, so we called Grandma for a ride.", choices:["attitude","toil","situation"], answer:2 },
  { id:"C22", q:"Picking up trash at the park is a good __________ that helps everyone.", choices:["deed","commotion","specialty"], answer:0 },
  { id:"C23", q:"After staying up too late, I felt tired and __________ all morning.", choices:["familiar","cranky","carefree"], answer:1 },
  { id:"C24", q:"Before the race, the coach gave us one piece of __________: “Don’t start too fast.”", choices:["toil","situation","advice"], answer:2 },
];

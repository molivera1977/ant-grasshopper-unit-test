/* ═══════════════════════════════════════════════════════
   THE ANT AND THE GRASSHOPPER — TEST · WRITTEN RESPONSE (#21, #22)
   R.A.D. FILL-IN (Marcos 10/21): like the R.A.D. review homework, but with
   boxes to type in — "no lines that need to be deleted".
   - r = the Restate line, printed in full (nothing to type).
   - a, d = the Answer and Detail sentences. Each {…} is a box the student
     fills with words found on the cited story page. "a|b" = forms accepted
     as matching the story (the sheet row reports "boxes that match").
   - Graded by the teacher (not auto-scored). Box words come from the cited page
     (pages 134 and 135, checked against the page pictures 12/7: Laughing, relax, plenty, napping
     on 134; prepared, situation, drops, search on 135).
═══════════════════════════════════════════════════════ */
window.WRITTEN_DIRECTIONS = 'Each answer is a R.A.D. answer with some words missing. R is done for you. Find the missing words in the story and type them in the boxes. Then type your whole R.A.D. answer in the big box.';

/* What each letter means — the same names as the R.A.D. Online Quiz */
window.RAD_STEPS = [
  { key: 'R', name: 'Restate', tip: 'This part is done for you. Read it.' },
  { key: 'A', name: 'Answer',  tip: 'Find the missing words in the story. Type them in the boxes.' },
  { key: 'D', name: 'Detail',  tip: 'Find the missing words that tell more. Type them in the boxes.' }
];

window.WRITTEN_PROMPTS = [
  {
    id: 'W1',
    label: 'Question 21',
    prompt: 'How does Grasshopper act when Ant tells him to collect water? Use details from page 134.',
    r: 'When Ant tells Grasshopper to collect water, Grasshopper does not take Ant seriously.',
    a: 'Grasshopper is {laughing|laughs} as he tells Ant, “You need to {relax}!”',
    d: 'He says there is {plenty} of water now, and he tells Ant to make {napping} his new specialty.'
  },
  {
    id: 'W2',
    label: 'Question 22',
    prompt: 'What lesson does Grasshopper learn at the end of the play? Use details from page 135.',
    r: 'At the end of the play, Grasshopper learns that it is important to get ready for the future.',
    a: 'Ant tells Grasshopper, “If you had {prepared}, you would not be in this {situation}.”',
    d: 'Ant can only share a few {drops} of water, so Grasshopper must still {search} for water.'
  }
];

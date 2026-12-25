// Typed questions show the key idea with one word missing, so the learner never has to guess
// the exact wording of a phrase. This file picks that word and recognizes it in an answer.

const COMMON = new Set(
  "and or the for with from into over under when then that than this before after between without within through per not one two via its their only more most some many like using use used should must can by in of on to as is are be it kafka spark flink".split(" ")
);

// Case endings a Korean noun carries in a phrase: "컨테이너는" asks for "컨테이너".
const PARTICLE = "(?:으로의|에서만|에서|에는|보다|으로|은|는|이|가|을|를|의|에|로|와|과)";
// Korean words that only describe a noun or join a sentence. They have too many synonyms.
const MODIFIER = /(?:하|되|내)는$|된$|적인$|[가-힣]{2}한$|(?:하|되)여$|(?:하|없)거나$|(?:가|하)며$|^(?:대한|위한|있는|있게|없는|또는|이상|필요할|가능하면|아니면|없으면|없거나|않는|번에|함께|하지|일치하지|전달되지)$/;
const OUTER_MARKS = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

function withoutParticle(word: string): string {
  return word.replace(new RegExp(`^([가-힣]{2,}?)${PARTICLE}$`), "$1");
}

// Singular and plural count as the same word.
function stem(word: string): string {
  return word.toLowerCase().replace(/-/g, "").replace(/ies$/, "y").replace(/(ss|x|ch|sh)es$/, "$1").replace(/([^su])s$/, "$1");
}

// The word to leave out: a content word that the topic name does not give away. The verb of a
// longer phrase stays, because "inspect" has too many synonyms. It stands first in English and
// last in Korean.
export function missingWord(phrase: string, topicName: string): string | undefined {
  const words = phrase.split(/\s+/).map((word) => word.replace(OUTER_MARKS, ""));
  if (words.length < 2) return undefined;

  const topic = topicName.toLowerCase();
  const candidates = words
    .map((word, index) => ({ word: withoutParticle(word), index, modifier: MODIFIER.test(word) || COMMON.has(word.toLowerCase()) }))
    .filter(({ word }) => /^[가-힣]{2,}$/.test(word) || /^[A-Za-z][A-Za-z-]{2,}$/.test(word))
    // A word that also stands elsewhere in the phrase would be readable there.
    .filter(({ word }) => phrase.toLowerCase().replace(/-/g, "").split(stem(word)).length === 2);
  const content = candidates.filter(({ modifier }) => !modifier);
  const verb = /[가-힣]/.test(phrase) ? words.length - 1 : 0;
  const nouns = content.filter(({ index }) => index !== verb || words.length === 2);
  const unnamed = nouns.filter(({ word }) => !topic.includes(stem(word)));

  const pool = [unnamed, nouns, content, candidates].find((list) => list.length > 0);
  // The longest word carries the most meaning. Of two equal ones the later is usually the noun.
  return pool?.reduce((best, item) => (item.word.length >= best.word.length ? item : best)).word;
}

// The phrase as it is asked: "inspect network a________".
export function phraseWithGap(phrase: string, missing: string): string {
  const letters = Array.from(missing);
  return phrase.replace(missing, letters[0] + "_".repeat(letters.length - 1));
}

// True when an answer contains the missing word. The words around it are already on screen, so
// "addresses", "network address", and "show network addresses" are all the same answer.
export function containsMissing(typed: string, missing: string, phrase: string): boolean {
  const words = typed.normalize("NFC").split(/\s+/).map((word) => word.replace(OUTER_MARKS, "")).filter(Boolean);
  // A list of guesses is not an answer.
  if (words.length > phrase.split(/\s+/).length + 1) return false;
  const pairs = words.slice(1).map((word, index) => words[index] + word);
  const wanted = stem(missing);
  const korean = new RegExp(`^${missing}${PARTICLE}?$`);
  return [...words, ...pairs].some((word) => (/^[가-힣]/.test(missing) ? korean.test(word) : stem(word) === wanted));
}

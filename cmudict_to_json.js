const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'cmu.dict');
const outputFile = path.join(__dirname, 'cmudict_ipa.json');

const C = {
  B: "b", CH: "tʃ", D: "d", DH: "ð", F: "f", G: "g", HH: "h",
  JH: "dʒ", K: "k", L: "l", M: "m", N: "n", NG: "ŋ", P: "p",
  R: "ɹ", S: "s", SH: "ʃ", T: "t", TH: "θ", V: "v", W: "w",
  Y: "j", Z: "z", ZH: "ʒ"
};

const V = {
  AA: "a", AE: "æ", AH: "ʌ", AO: "ɔ", AW: "aʊ", AY: "aɪ",
  EH: "ɛ", ER: "ɝ", EY: "eɪ", IH: "ɪ", IY: "i",
  OW: "oʊ", OY: "ɔɪ", UH: "ʊ", UW: "u"
};

const VOWEL_SET = new Set(Object.keys(V));

function vowelWithStress(base, stress) {
  if (stress === 0) {
    if (base === "AH") return "ə";
    if (base === "ER") return "ɚ";
  }
  return V[base];
}

function tokenToIPA(token) {
  const m = token.match(/^([A-Z]+)([0-2])?$/);
  if (!m) return token;

  const base = m[1];
  const stress = m[2] != null ? Number(m[2]) : null;

  if (!VOWEL_SET.has(base)) {
    return C[base] || base;
  }

  const ipaVowel = vowelWithStress(base, stress === null ? undefined : stress);
  return ipaVowel;
}

const dict = Object.create(null);

const lines = fs.readFileSync(inputFile, 'utf8').split(/\r?\n/);

for (let raw of lines) {
  if (!raw) continue;
  const line = raw.split('#')[0].trim();
  if (!line) continue;
  const parts = line.split(/\s+/);
  if (parts.length < 2) continue;
  const word = parts[0].toLowerCase().replace(/\(\d+\)$/, '');
  const phonemes = parts.slice(1);
  const ipa = phonemes.map(tokenToIPA).join("");
  if (!dict[word]) dict[word] = [];
  dict[word].push(ipa);
}

fs.writeFileSync(outputFile, JSON.stringify(dict, null, 2), 'utf8');
console.log(`Wrote ${outputFile} with ${Object.keys(dict).length} entries.`);

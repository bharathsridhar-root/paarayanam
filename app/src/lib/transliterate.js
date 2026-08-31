import Sanscript from '@indic-transliteration/sanscript'

// Every shloka is authored once, in a plain, accent-free phonetic spelling
// (the way chanting books usually print it, e.g. "krishna", "vishnu",
// "kalyaana") -- this is the "spoken english" text and also the source we
// convert into Devanagari and Tamil on the fly, so we never maintain three
// separate copies of the same line.
//
// A handful of very common words are ambiguous for a plain phonetic->itrans
// mapping (retroflex vs dental n/t/d, vocalic ऋ, etc), so we override those
// by hand for accuracy; everything else falls back to the itrans engine,
// which gets the vast majority of words right.
const WORD_OVERRIDES = {
  krishna: 'kRRiShNa',
  krishnah: 'kRRiShNaH',
  krishnaaya: 'kRRiShNaaya',
  vishnu: 'viShNu',
  vishnum: 'viShNum',
  vishnave: 'viShNave',
  naaraayana: 'naaraayaNa',
  naaraayanaaya: 'naaraayaNaaya',
  kalyaana: 'kalyaaNa',
  kalyaani: 'kalyaaNI',
  ganesha: 'gaNesha',
  ganeshaaya: 'gaNeshaaya',
  ganaathi: 'gaNaadhi',
  krishnaam: 'kRRiShNaam',
  krupa: 'kRRipaa',
  krupaa: 'kRRipaa',
  krupaavalambana: 'kRRipaavalambana',
  gnyaana: 'j~naana',
  gnyaanaananda: 'j~naanaananda',
  shankara: 'sha~Nkara',
  sankara: 'sha~Nkara',
  om: 'oM',
  aum: 'oM',
  namah: 'namaH',
  namaha: 'namaH',
  shivaaya: 'shivaaya',
  parvati: 'paarvatI',
  paarvatee: 'paarvatI',
  gowri: 'gaurI',
  saraswathi: 'sarasvatI',
  saraswati: 'sarasvatI',
  lakshmi: 'lakShmI',
  lakshmee: 'lakShmI',
  lakshmyai: 'lakShmyai',
  hanuman: 'hanumaan',
  hanumath: 'hanumat',
  anjaneyam: 'a~njaneyam',
  raama: 'raama',
  raamaaya: 'raamaaya',
}

function applyOverrides(text) {
  return text.replace(/[A-Za-z']+/g, (word) => {
    const key = word.toLowerCase()
    return WORD_OVERRIDES[key] || word
  })
}

function prepare(text) {
  if (!text) return ''
  // hyphens in the source are just word joins for readability in English;
  // treat them as spaces before transliterating to another script.
  const cleaned = text.replace(/[-:]/g, ' ')
  return applyOverrides(cleaned)
}

export function toDevanagari(spoken) {
  if (!spoken) return ''
  return Sanscript.t(prepare(spoken), 'itrans', 'devanagari')
}

export function toTamil(spoken) {
  if (!spoken) return ''
  return Sanscript.t(prepare(spoken), 'itrans', 'tamil')
}

// English mode shows the spoken/phonetic text as authored -- already the
// "as we speak, not as we write" form, so no diacritics to strip.
export function toSpokenEnglish(spoken) {
  return spoken || ''
}

export function renderScript(spoken, script) {
  if (script === 'sanskrit') return toDevanagari(spoken)
  if (script === 'tamil') return toTamil(spoken)
  return toSpokenEnglish(spoken)
}

function replacePhrases(text, phrases) {
  let matches = {};
  for (let i = 0; i < text.length; i++) {
    if (Object.hasOwn(phrases, text[i].toLowerCase())) {
      matches[i] = [i + 1, phrases[text[i].toLowerCase()]];
    }
  }
  let matched = [];
  while (Object.keys(matches).length > 0) {
    const new_matches = {};
    for (const [start, value] of Object.entries(matches)) {
      const [i, node] = value;
      if (node.end) {
        matched.push([start, i, node.end]);
      }
      if (i === text.length || !Object.hasOwn(node, text[i].toLowerCase())) {
        continue
      } else {
        new_matches[start] = [i + 1, node[text[i].toLowerCase()]];
      }
    }
    matches = new_matches
  }
  if (!matched.length) return text;
  matched.sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]));
  const replacements = [];
  while (matched.length) {
    const longest = matched.pop();
    replacements.push(longest);
    matched = matched.filter(x => x[1] <= longest[0] || x[0] >= longest[1]);
  }

  replacements.sort((a, b) => a[0] - b[0]);
  console.log(replacements);
  const result = [];
  let end_index = 0;
  for (const [from, to, with_] of replacements) {
    result.push(text.slice(end_index, from));
    result.push(with_);
    end_index = to;
  }
  result.push(text.slice(end_index));
  return result.join('');
}

function buildTrie(phrases) {
  const root = {};

  for (const [phrase, replacement] of Object.entries(phrases)) {
    let node = root;
    for (const char of phrase) {
      if (!node[char]) {
        node[char] = {};
      }
      node = node[char];
    }
    node.end = replacement;
  }

  return root;
}

function transformText(text, { useRemoval, useShorthand, usePhrases, useIPA, wordsToRemove, shorthands, phrases, wordToIPA, useBinary, maxNumber }) {
  if (usePhrases) {
    text = replacePhrases(text, phrases);
  }
  text = text.replace(/\b([a-zA-Z]+)\b/g, (match) => {
    const lower = match.toLowerCase();
    if (useRemoval && wordsToRemove.includes(lower)) {
      return '';
    }
    if (useShorthand && shorthands[lower]) {
      return shorthands[lower];
    }
    if (useIPA && wordToIPA[lower]) {
      return wordToIPA[lower][0];
    }
    return match
  });

  if (useBinary) {
    text = text.replace(/(\d+)(?![\.,])/g, (match, numStr) => {
      const num = parseInt(numStr, 10);
      if (num <= maxNumber) {
        const binary = num.toString(2)
          .replace(/0/g, '╻')
          .replace(/1/g, '┃');
        return `<span style="letter-spacing:-0.75em;margin-right:0.75em">${binary}</span>`;
      }
      return match;
    });
  }

  return text;
}

chrome.storage.sync.get(
  { maxNumber: 100, useBinary: true, useIPA: true, useShorthand: true, useRemoval: true, usePhrases: true },
  ({ maxNumber, useBinary, useIPA, useShorthand, useRemoval, usePhrases }) => {

    let wordToIPA = {};
    let shorthands = {};
    let wordsToRemove = [];
    let phrases = {};

    Promise.all([
      useIPA
        ? fetch(chrome.runtime.getURL("cmudict_ipa.json")).then(res => res.json())
        : Promise.resolve(null),
      useShorthand
        ? fetch(chrome.runtime.getURL("shorthands.json")).then(res => res.json())
        : Promise.resolve({}),
      useRemoval
        ? fetch(chrome.runtime.getURL("remove.json")).then(res => res.json())
        : Promise.resolve([]),
      usePhrases
        ? fetch(chrome.runtime.getURL("phrases.json")).then(res => res.json())
        : Promise.resolve({})
    ]).then(([ipaDict, shorthandDict, removeList, phrasesDict]) => {
      if (ipaDict) wordToIPA = ipaDict;
      if (shorthandDict) shorthands = shorthandDict;
      if (removeList) wordsToRemove = removeList;
      if (usePhrases) phrases = buildTrie(phrasesDict);

      const processed = new WeakSet();

      function replaceContent(node) {
        if (processed.has(node)) return;
        processed.add(node);

        if (node.nodeType === Node.ELEMENT_NODE &&
            ['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','CODE','PRE'].includes(node.tagName)) {
          return;
        }

        if (node.nodeType === Node.TEXT_NODE) {
          let text = node.nodeValue;
          text = transformText(text, {
            useRemoval: useRemoval,
            useShorthand: useShorthand,
            useIPA: useIPA,
            useBinary: useBinary,
            wordsToRemove: wordsToRemove,
            shorthands: shorthands,
            wordToIPA: wordToIPA,
            usePhrases: usePhrases,
            phrases: phrases,
            maxNumber: maxNumber,
          });

          if (text.includes('<span')) {
            const wrapper = document.createElement('span');
            wrapper.innerHTML = text;
            processed.add(wrapper);
            node.parentNode.replaceChild(wrapper, node);
          } else {
            node.nodeValue = text;
          }
        } else {
          node.childNodes.forEach(replaceContent);
        }
      }

      replaceContent(document.body);

      const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            replaceContent(node);
          }
        }
      });

      observer.observe(document.body, { childList: true, subtree: true });
    });
});

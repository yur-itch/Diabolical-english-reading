document.addEventListener('DOMContentLoaded', () => {
  const maxInput = document.getElementById('maxInput');
  const binaryToggle = document.getElementById('binaryToggle');
  const ipaToggle = document.getElementById('ipaToggle');
  const shorthandToggle = document.getElementById('shorthandToggle');
  const removalToggle = document.getElementById('removalToggle');
  const phrasesToggle = document.getElementById('phrasesToggle');
  const saveBtn = document.getElementById('saveBtn');

  chrome.storage.sync.get(
    {
      maxNumber: 100,
      useBinary: true,
      useIPA: true,
      useShorthand: true,
      useRemoval: true,
      usePhrases: true
    },
    ({ maxNumber, useBinary, useIPA, useShorthand, useRemoval, usePhrases }) => {
      maxInput.value = maxNumber;
      binaryToggle.checked = useBinary;
      ipaToggle.checked = useIPA;
      shorthandToggle.checked = useShorthand;
      removalToggle.checked = useRemoval;
      phrasesToggle.checked = usePhrases;
    }
  );

  saveBtn.addEventListener('click', () => {
    const maxNumberVal = parseInt(maxInput.value, 10);
    if (!maxNumberVal || maxNumberVal < 1) {
      alert('Enter a positive integer for threshold');
      return;
    }

    chrome.storage.sync.set({
      maxNumber: maxNumberVal,
      useBinary: binaryToggle.checked,
      useIPA: ipaToggle.checked,
      useShorthand: shorthandToggle.checked,
      useRemoval: removalToggle.checked,
      usePhrases: phrasesToggle.checked
    }, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ['content.js']
        });
      });
    });
  });
});

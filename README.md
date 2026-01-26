# Diabolical English Reading

A Chrome extension that transforms text on any webpage: shorthand replacements, multi-word phrase simplifications, IPA transcription, selective word removal, and even binary representations of numbers.
Customize your reading experience and maybe even become faster over time!

## Features

### 1. Binary Number Conversion

Transforms numeric values on a page into a custom visual binary representation using `┃` and `╻`. Numbers above a configurable threshold remain unchanged.

**Before:**
<img width="96" height="37" alt="image" src="https://github.com/user-attachments/assets/841c303c-c01e-468a-9e60-29cb004ea6da" />

**After:**
<img width="164" height="38" alt="image" src="https://github.com/user-attachments/assets/a33f25b3-1448-48d7-b679-60680b2a76a6" />

### 2. IPA (International Phonetic Alphabet) Replacement

Converts words into their phonetic transcription using the CMU dictionary in IPA notation.

**Before:**
<img width="117" height="35" alt="image" src="https://github.com/user-attachments/assets/bf4bb469-7ef0-40c2-844f-338aed80c00f" />

**After:**
<img width="112" height="32" alt="image" src="https://github.com/user-attachments/assets/185817b5-ca6c-4a04-9d17-c65cf51566d5" />

### 3. Shorthand Replacements

Automatically replaces words with shorthand symbols or abbreviations for faster reading, e.g., `and → &`, `because → ∵`.

**Before:**
<img width="159" height="28" alt="image" src="https://github.com/user-attachments/assets/35840787-a2c8-4903-bd9e-1443694f448b" />

**After:**
<img width="84" height="28" alt="image" src="https://github.com/user-attachments/assets/d37c516c-2a1e-4d9c-bc2d-170fbb6b8794" />

### 4. Remove Chosen Words

Removes words deemed unnecessary for streamlined reading. By default, words like "a" and "an" are removed.

**Before:**
<img width="186" height="28" alt="image" src="https://github.com/user-attachments/assets/90e0ceb3-0d40-4645-8795-d9a2ffe15ebd" />

**After:**
<img width="154" height="27" alt="image" src="https://github.com/user-attachments/assets/013ae952-4a06-4a65-8e6c-dba0361b82cf" />

### 5. Multi-word Phrase Replacement

Replaces predefined phrases with compact equivalents, e.g., `in order to → to`, `as soon as possible → ASAP`.

**Before:**
<img width="381" height="57" alt="image" src="https://github.com/user-attachments/assets/bf254179-e851-4d9f-a8a8-a73fdf8917b3" />

**After:**
<img width="367" height="29" alt="image" src="https://github.com/user-attachments/assets/44d6ab48-8ffe-42af-ac97-f7ad53825576" />

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/diabolical-english-reading.git
```

2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer Mode** (top-right toggle).
4. Click **Load unpacked** and select the repo folder.
5. Pin the extension for easy access.

## Usage

1. Click the extension icon to open the popup menu.
2. Toggle features on/off as desired.
3. Adjust the "Replacement threshold" for binary numbers.
4. Click **Save** to apply changes to the current page.
5. The page text will automatically update according to your settings.

## Configuration Files

* **cmudict_ipa.json** – Word-to-IPA dictionary.
* **shorthands.json** – Custom shorthand replacements.
* **remove.json** – List of words to remove.
* **phrases.json** – Multi-word phrase replacements.

To customize your experience you can modify those for yourself or even consider contributing

## Notes

* The extension avoids transforming `SCRIPT`, `STYLE`, `NOSCRIPT`, `TEXTAREA`, `CODE`, and `PRE` elements to preserve page functionality.

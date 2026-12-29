# Panda Hanzi

A Mandarin study app for the browser, covering every HSK level. No build step and no server code: open `index.html` from any static host, such as GitHub Pages.

- **Practice**: pinyin and tones, 3,039 characters, about 11,500 words and 165 sentences, sorted by HSK level (1 to 6, and 7 to 9 as one). Answer by choosing, typing, writing, listening or speaking.
- **Learn**: tone shapes, stroke order, character parts, pictures and stories.
- **Test**: pinyin with tones, speaking, and HSK-style questions for every level. HSK 4 is made to be hard: 122 questions built on mistakes people really make, sentence ordering, find-the-mistake, and a timed Nightmare test.

## Run it on your computer

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening the file directly doesn't work, because the page loads its data with `fetch`.

## Progress

Progress is kept in the browser. At the bottom of Practice, under Saved progress, it can also be saved to a secret GitHub gist to follow you between devices. The GitHub key is entered in the app and stays in that browser. **Never put it in this repository.**

## Files

| Path | What it holds |
|---|---|
| `core.js` | pinyin, data loading, saved progress, sound |
| `quiz.js` | rounds, handwriting pad, HSK questions, results |
| `looks.js` | how the panda changes at 10, 50, 100, 200, 500, 700, 1,000 and every next 1,000 |
| `speak.js` | listening, checking what was said, and the microphone check |
| `app.js` | the Practice, Learn and Test screens, and character lessons |
| `recognizer.js` | checks handwriting against the model strokes |
| `strokes.js`, `art.js` | the drawings under picture characters |
| `style.css`, `theme.css` | layout, then the colours and type of this app |
| `data/`, `audio/` | generated words, characters, sentences, questions and voice clips |
| `tools/content/` | the hand-written themes, sentences, questions, praise and stories |

To change words, sentences or questions, edit `tools/content/` and rebuild. You need `ffmpeg` and the Python packages `numpy`, `pypinyin`, `jieba` and `onnxruntime`. Put these in `tools/src/`:

- `hskvocab`, `ivankra`, `mmah`, `audiocmn`: clones of [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary), [hsk30](https://github.com/ivankra/hsk30), [makemeahanzi](https://github.com/skishore/makemeahanzi) and [audio-cmn](https://github.com/hugolpz/audio-cmn)
- `melo` and `kokoro`: the `vits-melo-tts-zh_en` and `kokoro-multi-lang-v1_1` voices from the [sherpa-onnx models](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models)

```sh
cd tools
python3 build.py speak   # makes missing computer voice clips, slow the first time
python3 build.py         # writes data/ and audio/
```

## Credits

- Word lists: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT) and [hsk30](https://github.com/ivankra/hsk30) (MIT)
- Meanings: [CC-CEDICT](https://cc-cedict.org/), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), shortened and edited
- Strokes and character origins: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi). Strokes come from Arphic fonts under the [Arphic Public License](licenses/arphic-public-license.txt), simplified to centre lines. Origins are LGPL, see [its notice](licenses/makemeahanzi-copying.txt)
- Strokes inside the drawings: [KanjiVG](https://kanjivg.tagaini.net) © Ulrich Apel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- Recordings: [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez, made louder and joined into larger files
- Computer voice for sentences and for words without a clear recording: [MeloTTS](https://github.com/myshell-ai/MeloTTS) (MIT) and [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache 2.0). `tools/content/voices.json` lists the words that use the second one because it was clearer

The HSK-style questions were written for this app. They are not official past papers.

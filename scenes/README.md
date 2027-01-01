# Films and Pictures

Made by scripts from a sample library, never by hand. The sample library is a folder on the maintainer's computer, not in
this repository: `SAMPLE` names it (music in `lib/`, `cache/`, and the few files the scenes use).

```sh
export AMETONE_APP=../Ametone SAMPLE=~/ametone-site-sample    # a checkout of the app, and the sample
bash serve.sh          # the app over the sample, at 127.0.0.1:18760; stop.sh ends it
node stills.mjs        # looks, surfaces, close-ups; or one: node stills.mjs aurora | surfaces | z
node phones.mjs; node ph2.mjs; node fx.mjs; node search.mjs
node loops.mjs         # the moving backgrounds and Study, as loops without a seam
node computer.mjs library    # a film: library import study stats settings
node phone.mjs p-library     # the same on a phone
bash put.sh            # everything into public/i/, in the size the site shows
```

`slow.mjs` slows the page's clocks while it films, so no picture is missed, and hands 60 pictures a second to ffmpeg.
`even.py` says for a slide whether every picture shows a new place. Backgrounds move 30 times a second in the app itself.

The app's build needs one line for the film of Settings, at the end of `features/backdrop/prefs.ts`:
`(window as unknown as Record<string, unknown>).film = setBackdrop;`. Build it to a folder of its own and name that in
`AMETONE_UI_DIR`.

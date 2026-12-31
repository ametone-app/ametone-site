# ametone.com

The website of [Ametone](https://github.com/ametone-app/Ametone), an open source music player for the music you own.

```sh
npm ci
npm run guide      # fetches the docs' text from the app's repository
npm run build      # writes dist/
npm run preview    # http://127.0.0.1:4173
npm run check      # links, names of settings, then every page in a browser on three screen sizes
```

With a checkout of the app beside it, `AMETONE_APP=../Ametone npm run guide` takes the docs from there.
The first check in a browser needs one: `npx playwright install chromium`.

## Where the Words Are

The front page is in `src/`. The docs are `docs/guide/` in the app's repository: change them there.

## Going Online

`.github/workflows/site.yml` builds and checks every push, once a day (for changes of the docs), and by hand under Actions.
It puts the site online only when the repository's variable `DEPLOY` is `on` (Settings › Secrets and variables › Actions ›
Variables). `SITE_BASE` and `SITE_URL` are for another address than `https://ametone.com/`.

## Licence

The code is under Apache 2.0, like Ametone. The music, paintings and photos belong to the people on the
[Credits page](src/Credits.tsx), each under the licence named there.

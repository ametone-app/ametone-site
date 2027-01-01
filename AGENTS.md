# ametone.com: rules for whoever changes it

The website of [Ametone](https://github.com/ametone-app/Ametone). `README.md` says how to run it.

## Where things are

| Path | What |
|---|---|
| `src/Landing.tsx`, `Tour.tsx`, `Looks.tsx`, `Less.tsx`, `Record.tsx`, `HearIt.tsx` | The front page |
| `src/Doc.tsx`, `DocsFrame.tsx` | How a page of the docs is drawn, and what is around it |
| `src/shows.tsx` | What `<!-- show: name -->` in the guide draws |
| `src/styles/theme.css`, `fonts.css`, `fonts/` | Copied from the app; copy them again when the app's colours change |
| `scripts/guide.mjs`, `read-guide.mjs`, `build.mjs` | Fetch the guide, read it, write one HTML file per page |
| `scripts/check-text.mjs`, `check-pages.mjs` | The checks |
| `scenes/` | How the films and pictures are made |

**The docs' text is not here.** It is `docs/guide/` in the app's repository, changed in the same commit as the feature. The
list in its `README.md` is the left pane: a new page needs a line there and nothing here. The site takes the guide from
`main` at each build.

## Design (locked)

- Parts and colours are the app's: my-you-eye and the app's own theme. One dark look.
- Every docs page is built the same way: a title, a short lead, sections; numbered steps with the number in its own column,
  one thing per step; coloured code. A page about something on screen shows it.
- A phone beside steps starts where the first step starts and ends where the last one ends: the steps stretch to it. Keep the
  text of such steps short, so they are never taller.
- What moves in the app moves here: a short silent loop (`src/Loop.tsx`, `scenes/loops.mjs`), only while it is on screen.
  A still ground stays a picture.
- A link stands in the sentence it belongs to. The way to the next page is at the end of every page and nowhere else. Only a
  choice between pages is a list of links (`Next` in `src/Doc.tsx`).
- A hint is one part with a light bulb, at most one or two on a page.
- A page of Use Ametone shows the app near its top, not text alone.
- Code never wraps: it scrolls sideways, and its comments stand on lines of their own.
- Text shares one left edge. An answer starts where its question starts, or in one second column, and is never larger or
  heavier than the question.
- Every phone is `src/Phone.tsx`. Its pictures are taken with room for the status bar, so its corners cut nothing.
- Nothing is blurred over content that scrolls (`backdrop-blur`): Firefox draws it anew in every frame. The header is solid.
- The header has one kind of item. GitHub is a word there on a computer and the sign on a phone;
  the footer has the sign too. The logo has no ground (`logo.svg`); only the
  browser tab has the tile.
- Docs, left: a pane to the window's edge, its text under the logo. A group is a bright heading with an icon, its pages
  stand smaller and quieter under it, along one line. On This Page is built the same.
- The tour's names say what a person does there, not the name of the tab.
- A caption is centred under a phone picture. A section fits a window of 1440 x 900.
- A picture that shows a difference is a close-up: the difference must be seen without looking for it.
- No boxes with a coloured line on one side. No walls of bullets.
- What needs the user's own server says so where it is shown, with a link to how it is set up.
- Sound starts only on a press, one at a time. With reduced motion nothing moves by itself.
- Text has a contrast of 4.5:1, a touch target 44 px.
- Links go to pages of this site, never to the guide on GitHub or a wiki.
- Everything shown or heard is openly licensed and on the Credits page. No plugin is named but the public ones. Nothing is
  claimed about prices.
- A CSS fix for a gap of the library names its issue in my-you-eye.

## When the app changes

| In the app | On the site |
|---|---|
| What a screen, setting or button does or is called | Its page in the app's `docs/guide/`, in the same commit |
| How a tab looks | That tab's two films (`scenes/computer.mjs`, `phone.mjs`) |
| The parts of Minimal | As Little as You Like (`less.mjs`) and Change the Look (`stills.mjs`) |
| Backgrounds, surfaces, colours, Adaptive Text | The pictures of Make It Yours and Change the Look (`stills.mjs`) |
| Import, Search Details, the player | The films on Add Music, Covers and Details, Play Music (made from the tour's) |
| The search in Import | The picture on Add Music (`search.mjs`) |
| Study | Its loop (`loops.mjs`) and its two films |
| Audio effects | Shape the Sound: the picture (`fx.mjs`) and the sounds |
| Sharing | The picture With Friends (`ph2.mjs`), two questions on the front page |
| What is sent to whom, permissions, accounts | The front page's questions, with Google Play's form |
| A new platform or store | Where Is Your Music, the question about devices, the guide's Install |

## Working here

- How a page of the docs is written: the guide's `README.md`. `check-text.mjs` refuses long code lines, lone links and
  stacks of paragraphs.
- `npm run build && npm run check` pass before a commit. No AI attribution in commits.
- Comments: at most two lines, saying what the code does. Files stay under 250 lines.
- Nothing private: no paths of a computer, no personal data, no unlicensed names.

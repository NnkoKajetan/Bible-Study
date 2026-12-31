# Kids' Bible Storybook

Every Bible story in time order for ages 3 to 6, in English, Swahili and Arabic, with one picture for each story.

- `index.html`: the site. The home page is a path of story pictures for children, and a story opens as a full-screen book. The "Grown-ups" link opens the scrolling timeline of all stories, the family trees and the notes on the book.
- `js/reader.js`: the story path, the page-by-page book, read-aloud and the stars. It turns each paragraph of a story into one page.
- `js/stories.js`: the finished stories. Add new stories here.
- `js/plan.js`: the grown-ups' timeline, search and family trees.
- `js/audio.js` and `audio/`: the read-aloud recordings, when they exist.
- `js/data.js`: the full list of 478 stories and the 8 family trees.
- `img/`: one picture for each finished story.
- `img/small/`: small copies for the story path. Run `python3 tools/make_thumbs.py` after you add pictures.

The site is static. GitHub Pages serves it from the `main` branch, root folder.

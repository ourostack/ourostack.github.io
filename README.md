# ourostack.github.io

Forwards Pages addresses that a repository rename would otherwise break. GitHub redirects a renamed repository, but not its Pages site.

- `/gatefold/`, `/gatefold/privacy/` and `/gatefold/support/` go to [Anyhoo](https://github.com/ourostack/anyhoo). Anyhoo 1.0's App Store listing links to them, so keep them for as long as any released version does.
- `/` goes to [ouroboros.bot](https://ouroboros.bot/).
- `/mehen/` is a small game in one file, with nothing to build or update. Beside it, `sw.js` keeps a copy on the visitor's device so the game opens with no signal. Don't just delete `sw.js`: people who have it would keep it. To retire it, take its registration out of `index.html` and ship a `sw.js` that deletes the `mehen` cache and unregisters itself. It isn't on Ouro UI on purpose: it's a picture book, not an app.
- `/meerkats/` is a small picture to tap, also one file and off Ouro UI for the same reason. Its last screen links the sources for what the meerkats say.

Any other address gets `404.html`, a page on [Ouro UI](https://ui.ouroboros.bot/docs/static-css/). `ouro/` holds its files, which Ouro Current updates, so leave them as they are.

Never create a new repository named `gatefold`: that would end GitHub's redirect from the old name.

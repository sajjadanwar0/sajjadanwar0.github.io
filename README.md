# sajjadanwar0.github.io

Personal site of Sajjad Khan, published at https://sajjadanwar0.github.io.

## Edit

| To change | Edit |
| --- | --- |
| Papers, citation counts, citing works | `src/data/papers.ts` |
| Figures on the paper pages | `src/data/figures.ts` |
| Research directions | `src/data/research.ts` |
| News on the home page | `src/data/news.ts` |
| Software page | `src/data/software.ts` |
| CV page | `src/data/cv.ts` |
| Email and profile links | `src/data/site.ts` |
| PDFs | `public/Sajjad-CV.pdf`, `public/Sajjad-Publications.pdf`, `public/papers/` |
| Images for shared links | `public/cards/` |

Totals on the home page are computed from the papers. Update `countsAsOf` when the counts change.

## Run locally

`./site up`, then open http://sajjadkhan.test. If port 80 is taken: `SITE_PORT=8090 ./site up`.

Without Docker: `yarn install && yarn dev`, then open http://localhost:3000.

## Publish

Push to `main`. GitHub Actions builds the site and deploys it to GitHub Pages.

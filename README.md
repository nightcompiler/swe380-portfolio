# Raj Shekhar Sharma — Personal Portfolio

A responsive personal portfolio developed for SWE 380 Assignment 1 at the University of Michigan-Flint. It presents my education, experience, skills, and selected projects to potential employers and professional contacts.

## Live Website

The portfolio is published using GitHub Pages.

[Visit my live portfolio](https://nightcompiler.github.io/swe380-portfolio/)

The website is deployed from the master branch and root directory.

## Features

- About, Resume, Portfolio, and Contact sections.
- Two selected projects: CHOREOGRAPHED and Arduino Solar Tracking.
- Responsive layout, keyboard navigation, and reduced-motion support.
- Professional email and LinkedIn contact links.

## Technologies

HTML, CSS, and vanilla JavaScript, with Poppins from Google Fonts and Ionicons. No backend, database, or build process is required.

## Run locally

Install Git and Python 3, then run:

```sh
git clone https://github.com/nightcompiler/swe380-portfolio.git
cd swe380-portfolio
python -m http.server 8000
```

Open http://localhost:8000 in a browser. Stop the server with Ctrl+C. To review the implementation branch before merging, run `git switch feature/portfolio-personalization` before starting the server.

## Engineering workflow

- [Original implementation issue](https://github.com/nightcompiler/swe380-portfolio/issues/1)
- [Feature branch](https://github.com/nightcompiler/swe380-portfolio/tree/feature/portfolio-personalization)
- `content-notes.md`: approved professional information.
- `ai-log.md`: AI assistance, planning, human review, and testing notes.

UMGPT assisted with planning and implementation guidance. ChatGPT assisted with generating and refining implementation files. Changes are reviewed and tested before merging.

- [Merged pull request #2](https://github.com/nightcompiler/swe380-portfolio/pull/2)
- `acceptance-tests.md`: Acceptance criteria, testing results, and live website verification.

## Limitations

The site is static and requires JavaScript for section navigation. Contact links open an email application or LinkedIn; there is no message submission service. Project cards are text-only because project images and external links were not approved. Fonts and icons depend on external services. Unused original template assets and styles remain in the repository.

## Attribution and license

Adapted from [vCard — Personal Portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) by codewithsadee. Copyright (c) 2022 codewithsadee. The original MIT license is preserved in [LICENSE](LICENSE).

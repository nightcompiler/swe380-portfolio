# Acceptance Criteria and Testing

## Testing Environment

- Operating system: Windows
- Browser: Google Chrome
- Local server: Python HTTP Server
- Local URL: http://localhost:8000
- Branch: feature/portfolio-personalization

## Acceptance Criteria

| ID | Acceptance criteria | Verification method | Result |
|---|---|---|---|
| AC1 | Website displays my correct name and professional title | Inspect About page and sidebar | Pass |
| AC2 | Portfolio contains two accurate personal projects | Compare project descriptions with content-notes.md | Pass |
| AC3 | All four navigation sections work | Click About, Resume, Portfolio, and Contact | Pending |
| AC4 | Website works on desktop and mobile | Inspect responsive layout using Chrome DevTools | Pass |
| AC5 | Original template personal information is removed | Review all four sections for placeholder content | Pending |

## Additional Testing

| Test | Verification method | Result |
|---|---|---|
| Website loading | Open localhost:8000 | Pass |
| Sidebar functionality | Expand and collapse contact details | Pass |
| Keyboard navigation | Navigate using Tab and Enter | Pass |
| Focus visibility | Observe keyboard focus indicators | Pass |
| LinkedIn link | Open the professional profile | Pass |
| Email link | Open the configured email application | Pass |
| Favicon | Inspect the browser tab | Pass |
| Image accessibility | Review image alt attributes | Pass — source review |
| Browser console | Inspect console for errors | Pass |
| Privacy | Review files for private information and credentials | Pass |
| Git whitespace | Run git diff --check | Pass |

## Known Limitations

- The website is static and does not use a backend or database.
- Project cards contain descriptions rather than unverified external links.
- The email link requires a configured email application.
- Some unused template assets and CSS remain in the repository.
- GitHub Pages deployment and live website testing are pending.

## GitHub Pages Deployment and Live Verification

**Live website:** https://nightcompiler.github.io/swe380-portfolio/

**Deployment source:** master branch, root directory

**Pull request:** #2

**Merge commit:** 1a6d2af

| Test | Result |
|---|---|
| GitHub Pages deployment | Pass |
| Public website accessibility | Pass |
| Correct professional information | Pass |
| Navigation functionality | Pass |
| Both personal projects displayed | Pass |
| CSS and icons loading | Pass |
| Personalized favicon | Pass |
| Email and LinkedIn links | Pass |
| Mobile responsiveness | Pass |
| Browser console inspection | Pass |
| Comparison with local website | Pass |

### Deployment observations

The website was successfully published using GitHub Pages. I manually tested the published version and did not observe any significant differences from the local version or any new functionality issues.

The existing limitations remain unchanged. The website is static, does not include a backend, and retains some unused template assets.
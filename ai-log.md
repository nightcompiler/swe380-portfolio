# AI Assistance Log

## Project Information

- Course: SWE 380
- Assignment: GitHub + AI Engineering Practice
- Repository: nightcompiler/swe380-portfolio
- Default Branch: master
- Feature Branch: feature/portfolio-personalization
- AI Tools: UMGPT and ChatGPT

## Interaction 1 — Initial Project Analysis

### Purpose

I used UMGPT to analyze the existing portfolio template and identify the changes needed to personalize it using my approved professional information.

### Context Provided

I provided a 62-page PDF source snapshot containing:

- content-notes.md
- index.html
- assets/css/style.css
- assets/js/script.js
- README.md

The source snapshot represented commit f8864d9e8aaa9855b82a7cb34d5c60a71864de62.

### Prompt Summary

I asked the AI to analyze the existing HTML, CSS, and JavaScript portfolio template and develop a plan to personalize it using content-notes.md as the approved source of information.

I instructed the AI to preserve the existing layout, avoid inventing professional information, maintain accessibility, protect private information, and avoid adding a backend, database, login system, or unnecessary dependencies.

I also requested a plan before any implementation.

### AI Response Summary

The AI identified that:

- The website still contained original template information.
- JavaScript functionality depended on specific HTML elements and data attributes.
- Removing the testimonial modal without updating JavaScript could cause errors.
- Navigation depended on button text and matching positions.
- The existing contact form did not actually deliver messages.
- My longer name could cause sidebar layout problems.
- The README still described the original template.

The AI requested the original assignment instructions before developing the complete implementation plan.

## Interaction 2 — Assignment-Specific Implementation Plan

### Purpose

I provided the original assignment PDF and requested a detailed implementation plan that followed Questions 6, 7, and 8.

### Prompt Summary

I asked the AI to provide:

1. A file-by-file implementation plan.
2. Recommendations for retaining, modifying, or removing existing sections.
3. Three meaningful implementation commits.
4. Technical risks and assumptions.
5. Accessibility, privacy, and functionality concerns.
6. A testing checklist.
7. Decisions requiring human approval.

### Acceptance Criteria

1. The landing page displays my correct name and professional role.
2. The portfolio contains at least two accurate projects.
3. Navigation links move to their correct sections.
4. The website remains usable on a mobile or narrow viewport.
5. No original template personal information remains.

### AI Response Summary

The AI recommended retaining the existing dark theme, sidebar, timeline styling, responsive layout, and article-based navigation.

The proposed changes included:

- Updating personal information and the About section.
- Removing unsupported testimonials, clients, and blog content.
- Replacing the original education and experience.
- Adding CHOREOGRAPHED and Arduino Solar Tracking Project.
- Replacing unsupported skill percentages with skill lists.
- Removing fake project links and unnecessary filters.
- Replacing the contact form and map with professional contact links.
- Updating related JavaScript when HTML elements are removed.
- Improving responsive styling and keyboard accessibility.
- Updating README.md while preserving original attribution.

The AI also provided a testing checklist and divided the implementation into three meaningful commits.

No implementation code was generated during the planning stage.

## Question 7 — Human Review

### Accepted Plan Element

I accepted the suggestion to preserve the existing portfolio design and remove sections that did not have approved content. This allows me to personalize the website without unnecessarily rebuilding the entire project.

### Revised Plan Element

I decided to limit the removal of unused CSS and image assets. I want to focus on changes that are necessary for personalization, functionality, and accessibility rather than performing a complete cleanup of the original template.

### Risk Identified by AI

Removing HTML elements without updating the corresponding JavaScript could cause errors. I will make related HTML and JavaScript changes together and test them before committing.

### Risk Missed by AI

The initial AI analysis did not specifically address verifying the original license file and preserving attribution when updating the README. This was addressed in the second implementation plan.

I will preserve the original license and required attribution.

## Proposed Implementation Scope

- Retain About, Resume, Portfolio, and Contact sections.
- Remove unsupported template sections.
- Use only approved professional information.
- Use initials instead of an unrelated template profile picture.
- Use text-based project cards without invented links or images.
- Include approved professional experience, education, skills, volunteer experience, certifications, awards, and languages.
- Preserve the original layout and attribution.
- Avoid unnecessary dependencies and major structural changes.

## Planned Implementation Commits

### Commit 1 — Update portfolio identity and navigation

Personalize the sidebar and About section, simplify contact information, remove unsupported sections, and update related navigation functionality.

### Commit 2 — Add accurate projects and experience content

Add approved education, professional experience, technical skills, and both projects. Update the README and remove remaining template personal information.

### Commit 3 — Improve responsive layout and accessibility

Review mobile usability, keyboard navigation, focus indicators, alternative text, and browser console errors. Make necessary corrections.

## Additional AI Assistance

ChatGPT was also used to help understand the assignment requirements, organize the GitHub workflow, review the UMGPT plan, and prepare documentation.

## Implementation and Testing Status

Implementation and testing have not yet been completed. Additional AI interactions, human review decisions, test results, and corrections will be recorded as the project progresses.

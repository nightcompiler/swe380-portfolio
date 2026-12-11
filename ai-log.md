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


## Implementation 1 — Portfolio Identity and Navigation

**Commit:** ba82151

**Commit message:** Update portfolio identity and navigation

**Files modified:**
- index.html
- assets/js/script.js
- assets/css/style.css

### Changes implemented

- Replaced the original template identity with my professional information.
- Personalized the About section.
- Added my professional email and LinkedIn profile.
- Removed the Blog, testimonials, clients, map, and contact form.
- Updated JavaScript navigation and sidebar functionality.
- Improved responsive styling and keyboard accessibility.

### Human review

| File | Review and correction |
|---|---|
| index.html | Corrected the description of RStudio because it is a development environment rather than a programming language. Removed an unnecessary figure tag. |
| script.js | Checked navigation functionality and removed dependencies on deleted testimonial and contact form elements. |
| style.css | Reviewed the layout using Chrome DevTools and tested mobile responsiveness. |
| index.html | Identified trailing whitespace using git diff --check and corrected it before committing. |

### Testing performed

- Verified personalized identity and About content.
- Tested navigation between the four sections.
- Checked the browser console for JavaScript errors.
- Tested the mobile layout at 400px and 320px widths.
- Tested sidebar contact expansion and collapse.
- Tested keyboard navigation using Tab and Enter.

### Current limitations

The Resume and Portfolio sections still contain original template content. These will be personalized in the second implementation commit.

### AI assistance

UMGPT provided the implementation plan and proposed code. ChatGPT assisted with assembling replacement files, reviewing changes, and guiding testing and Git operations. I applied the changes locally, performed browser testing, corrected formatting issues, and committed the reviewed files.

## Implementation 2 — Human Review of AI Plan

**Commit ID:** 764d949

**Commit message:** Personalize resume and portfolio content

**Status:** Successfully committed and pushed to GitHub.

### Accepted suggestion

I agreed with UMGPT's suggestion to organize my skills into categories instead of using percentage-based skill bars. This makes more sense because I do not have a specific measurement to justify those percentages.

I also agreed with removing the original demonstration projects and replacing them with my two actual projects.

### Revised suggestion

I clarified that RStudio should be categorized as a tool rather than a programming language. I also requested that unnecessary changes to the existing CSS and assets be avoided.

### Risk identified by AI

UMGPT identified that removing the portfolio filters without updating the JavaScript could cause errors. I agreed that both files should be updated together and tested afterward.

### Risk overlooked by AI

The AI did not specifically consider whether the remaining template assets, such as the original favicon, could still contain the template's branding. I will check this during the final review.

### Final decision

I approved the proposed plan with minor clarifications. I will provide the latest files from Commit 1 to avoid losing previously reviewed changes. I will review and test the generated code before committing it to GitHub.

## Implementation 2 — Resume and Portfolio Personalization

### AI assistance

UMGPT generated the implementation plan. Since UMGPT could not provide the downloadable replacement files, I used ChatGPT to generate them based on the approved plan and my latest local files.

### Human review

| File | AI-generated changes | Human review |
|---|---|---|
| index.html | Replaced demonstration content with my professional information. | Reviewed the Resume and Portfolio sections against my content notes. |
| index.html | Replaced percentage-based skill bars with grouped skills. | Verified that RStudio was categorized under tools instead of programming languages. |
| script.js | Removed unnecessary portfolio filtering code. | Reviewed the removal of functionality that was no longer needed. |
| style.css | Added styling for project cards and Resume content. | Tested the desktop and mobile layouts and checked for visual issues. |

### Testing results

- Verified that both approved projects appear correctly.
- Confirmed that the original demonstration projects and portfolio filters were removed.
- Verified that the Resume contains my approved professional information.
- Checked the desktop and mobile layouts.
- Ran git diff --check and found no whitespace errors.

### Current limitations

The projects do not include images or external links because these were not provided in my approved content notes. Unused template assets and the favicon will be reviewed during the final implementation.

### Final decision

I approved the changes after reviewing the website and checking its layout. The original dark theme and overall template structure have been preserved.

## Implementation 3 — Final Improvements Plan

For the final implementation, I decided to continue using ChatGPT instead of requesting another response from UMGPT.

The proposed changes include updating the favicon, reviewing accessibility, checking for remaining placeholder content, and updating the README documentation.

I decided to avoid unnecessary redesign or extensive removal of unused template assets because these changes could introduce new issues.

The original license, responsive layout, professional content, and previously reviewed functionality will be preserved.

I will review the final changes and perform acceptance testing before merging the feature branch.

### Implementation 3 — Human Review

For this implementation, I used ChatGPT to prepare the final changes instead of requesting another response from UMGPT.

| File | AI-assisted change | Human review |
|---|---|---|
| index.html | Updated the favicon reference | Checked that the reference points to the new SVG file. |
| style.css | Improved focus indicators and reduced-motion support | Reviewed the changes to ensure the original design was preserved. |
| rss-favicon.svg | Created a personalized favicon | Reviewed the initials and colors for consistency with the portfolio. |
| README.md | Updated project documentation | Reviewed the project description, setup instructions, limitations, and template attribution. |

### Decisions and limitations

- Preserved the original LICENSE.
- Kept the existing JavaScript unchanged.
- Retained unused template assets and CSS to avoid unnecessary changes.
- Did not introduce new dependencies or backend functionality.
- Git diff inspection identified an unnecessary blank line at the end of the AI log.

Final browser acceptance testing results will be documented separately.

## Original UMGPT Conversation

The original UMGPT prompts and responses are available in
[UMGPT-conversation.md](UMGPT-conversation.md).

This includes the initial source-code analysis, implementation
planning, Commit 1 implementation recommendations, and
Commit 2 planning.

ChatGPT was used to assist with the remaining implementation
and documentation.

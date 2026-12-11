SWE380_Portfolio_Project_Context.pdfPDF DocumentI have attached PDF versions of my existing project source files and the assignment instructions. The PDFs contain the original source code. Please review them before proposing any changes.I’ve reviewed the provided 62-page source snapshot, including all five files:content-notes.mdindex.htmlassets/css/style.cssassets/js/script.jsREADME.mdI’ll use this as the baseline for repository nightcompiler/swe380-portfolio, branch feature/portfolio-personalization, at commit f8864d9e8aaa9855b82a7cb34d5c60a71864de62. The snapshot does not include unpushed local edits.What I foundApproved content is documented, but index.html still contains the original template identity, biography, education, employment, projects, testimonials, clients, blog posts, and Sacramento map.The template structure is interconnected. JavaScript depends on specific data-* attributes for sidebar controls, testimonials, filtering, form validation, and navigation.Removing sections requires coordinated changes. For example, removing the testimonial modal without updating its JavaScript would cause a null-element error and could prevent later functionality from initializing.Navigation depends on button text and matching positions between navigation links and page articles.The contact form validates inputs but does not implement message delivery.The longer approved name may affect the desktop sidebar, where the current CSS forces the name onto one line.The README still documents the upstream template, rather than your personalized project.I’ll preserve the existing template structure where practical, use only your approved content, and avoid inventing responsibilities, proficiency percentages, project links, or other unsupported details. I’ll also distinguish PDF line-wrapping artifacts from actual source-code problems.I don’t see the assignment instructions in the material received. Could you attach the assignment PDF or paste its parsed text so I can review its requirements before proposing changes?SWE_380_CSC_580_Assignment_01_1.pdfPDF DocumentI have attached the original SWE 380 assignment instructions.Please review the assignment requirements alongside the previously provided 62-page source snapshot.I have already completed the following:Forked the original portfolio template.Created the repository swe380-portfolio.Created the GitHub project issue.Defined five acceptance criteria.Created the feature/portfolio-personalization branch.Created content-notes.md.Made the initial content commit.Please focus on Questions 6, 7, and 8 of the assignment.Based on your initial source-code analysis, provide:A detailed file-by-file implementation plan.Which existing sections should be retained, modified, or removed.A breakdown of changes into three meaningful implementation commits.Technical risks and assumptions.Potential accessibility, privacy, and functionality concerns.A testing checklist that covers the assignment requirements and my acceptance criteria.Any questions that require my approval before implementation.My acceptance criteria are:The landing page displays my correct name and professional role.The portfolio contains at least two accurate projects.Navigation links move to their correct sections.The website remains usable on a mobile or narrow viewport.No original template personal information remains.Keep the implementation simple and appropriate for an undergraduate software engineering assignment. Preserve the existing overall design and avoid unnecessary changes.Use content-notes.md as the approved source of professional information.Do not generate implementation code or modify any files yet. I must review and approve the plan first.Review summaryI reviewed the assignment instructions alongside all five files in your 62-page source snapshot. This plan focuses on Questions 6, 7, and 8 and treats your completed setup work as complete.Recommended approach: retain the template’s dark theme, sidebar, article-based navigation, timeline styling, and responsive breakpoints. Personalize its content, remove unsupported demo sections, and make only the small JavaScript and CSS corrections needed for reliable navigation and accessibility.No implementation code is included, and no files have been modified. Findings below come from the supplied PDFs—not a live repository or browser inspection.1. Assignment alignment: Questions 6–8Question 6: Context-specific AI promptYour request already includes acceptance criteria, a source of truth, design constraints, risks, and a requirement to plan before implementation.For the saved assignment record, explicitly state:Purpose: present your student skills and projects to internship reviewers.Allowed changes: index.html, assets/css/style.css, assets/js/script.js, README.md, and assignment documentation such as ai-log.md.Non-goals: no backend, database, login, analytics tracker, or external data collection.Attribution constraint: preserve the original license and required template attribution.Save your prompt and this response, or an accurate dated summary, in ai-log.md. Do not include the PDFs or private source documents merely to document AI use.Question 7: Human review of the planBefore implementation, record your own decisions:Accepted plan element: identify a specific recommendation you accept.Revised plan element: identify what you changed and why.Risk identified by AI: select a risk from this plan.Risk missed by AI: record an actual omission you discover; do not invent one.One omission in my initial analysis was the need to verify the actual license file and preserve attribution while replacing the upstream README. That is now addressed below and can be described accurately if you use the initial response as your review baseline.Question 8: Incremental implementationUse three new implementation commits on feature/portfolio-personalization, in addition to your completed initial content commit. Each commit should leave the site loadable, with no newly introduced JavaScript errors.2. Detailed file-by-file plancontent-notes.md — retain unchangedUse this file as the sole approved professional-content source.Preserve the name Raj Shekhar Sharma and role Computer Science Student.Preserve supplied dates and organization names.Do not add duties for UROP, Student Ambassador, or Resident Advisor.Do not invent project URLs, education start dates, award semesters, or numerical skill ratings.Do not add personal contact information beyond the approved professional email and LinkedIn URL.Any later content correction should be explicitly approved and recorded here before appearing on the website.index.html — primary content changesDocument identityReplace the generic page title with a personalized portfolio title.Preserve existing CSS, font, and script references unless testing establishes a problem.Do not assume the existing avatar or favicon represents you.SidebarReplace the template name, title, email, and location with approved values.Remove the template phone number and birthday.Replace placeholder social links with your approved LinkedIn link.Use a text-based initials treatment instead of the demo avatar, subject to your approval.Give icon-only controls and links accessible names.NavigationRetain About, Resume, Portfolio, and Contact.Remove Blog and its navigation button together.Add explicit navigation targets so JavaScript does not depend on button text or matching array positions.Preserve the initial About view and the template’s section-switching interaction.AboutWrite a short biography strictly from your education, project, and experience notes.Repurpose “What I’m doing” as Areas of focus, retaining the existing card layout:Programming.User experience research and design.Hardware prototyping.Communication and student engagement.Remove commercial-service claims such as professional mobile application development.Remove testimonials, their modal, and client logos.ResumeReplace demo education with University of Michigan-Flint, Bachelor’s in Computer Science, expected December 2027.Replace demo experience with approved roles and dates.Include supplied responsibilities only for International Education Programming Assistant.Display other approved roles with organization and dates only; do not publish internal notes about missing responsibilities.Replace numerical skill bars with grouped skill lists.Keep optional volunteer, certification, awards, and language content restrained so the page remains readable.PortfolioReplace all nine demo projects with:Fair Task Management System — CHOREOGRAPHED, 2025.Arduino Solar Tracking Project, 2025.Give each project a title, type, year, and accurate description.Do not reuse demo screenshots as if they depict your projects.Recommend removing project filters: two projects do not justify the added controls.Use readable, non-clickable cards unless you supply approved project destinations. Remove fake href="#" links and the clickable “eye” treatment.ContactRemove the Sacramento map.Replace the non-delivering form with clearly labeled professional email and LinkedIn links.Do not imply that the website can send messages.A short note may explain that the email link opens the visitor’s configured email application.assets/js/script.js — small, coordinated correctionsRetain sidebar expansion and section navigation.Remove testimonial/modal code in the same commit as the corresponding HTML.Remove filter/select code when project filters are removed.Remove form-validation code when the form is removed.Replace text-based, index-dependent navigation with explicit target matching.Update active navigation state accessibly, using a straightforward button-based pattern rather than introducing a complex tab widget.Update the sidebar control’s expanded state.Ensure keyboard-triggered section changes do not leave focus in hidden content; use a predictable heading focus destination where appropriate.Guard remaining element lookups where useful, without retaining large blocks of obsolete feature code.Important source detail: data-selecct-value is misspelled consistently in both HTML and JavaScript. It currently matches; changing only one side would break filtering. Removing the filters avoids this issue entirely.assets/css/style.css — targeted correctionsPreserve the theme, typography, gradients, borders, card styling, and existing breakpoints.Allow your longer name and role to wrap without forcing sidebar overflow.Address flex-item shrinking and long email/link wrapping.Verify collapsed and expanded sidebar heights after changing its content.Keep project descriptions readable and cards aligned.Remove pointer cursors and hover affordances from non-interactive cards.Add clear keyboard focus indicators.Check text and control contrast; adjust only combinations that fail.Add a reduced-motion preference for existing animations and transitions.Check that the fixed mobile navigation does not cover content or focused controls.Remove clearly obsolete feature-specific styles if helpful, but avoid broad stylesheet cleanup.There is an existing undefined variable, --fw-3, in .service-item-text. Correct it to an existing intended weight when that region is modified.README.md — personalize while preserving creditReplace upstream promotional material with:Project purpose and intended audience.Technologies used.Local viewing instructions.Feature-branch workflow summary.Acceptance criteria and testing guidance.Known limitations: static site, no form delivery, and project URLs absent unless supplied.AI assistance summary or reference to ai-log.md.Original template attribution and license information.Do not invent issue, commit, pull-request, or live-site URLs. Add actual URLs when available.ai-log.md — new assignment documentationRecord:Prompt and response or an accurate dated excerpt/summary.Your Question 7 review.Approved scope and any revisions.AI assistance used for each implementation increment.Actual testing outcomes, once tests have been performed.License and assets — inspect before changingThe snapshot shows “MIT” in the README and a CSS copyright comment, but does not include the license file or image contents.Verify and preserve the original license file and required copyright notices.Remove demo personal images from active page references.Review obsolete demo assets separately; do not perform a broad deletion merely to simplify the repository.Keep attribution distinct from template persona information: required author credit should remain.3. Section decisionsExisting sectionDecisionReasonOverall theme and layoutRetainMeets the design-preservation constraintSidebarModifyReplace identity and remove unsupported contactsAboutModifyPresent approved student informationService cardsRepurposeShow supported areas of focusTestimonials and modalRemoveNo approved testimonialsClientsRemoveNo approved client relationshipsEducation timelineModifyReplace demo educationExperience timelineModifyUse approved roles and datesPercentage skill barsReplaceNo supported percentage ratingsPortfolioModifyPresent two accurate projectsProject filtersRemoveUnnecessary for two projectsBlogRemoveNo approved blog contentContact pageRetain and simplifyProvide working contact linksSacramento mapRemoveIncorrect locationContact formRemoveNo message-delivery implementation4. Three meaningful implementation commitsCommit 1 — Update portfolio identity and navigationFiles: index.html, assets/js/script.js, small necessary CSS changes, ai-log.md.Personalize document title, sidebar, and About content.Remove Blog, testimonials, clients, map, and unsupported contact details.Replace the form with email and LinkedIn links.Remove matching obsolete JavaScript.Make navigation target-based and retain four sections.Handle essential name wrapping immediately.Verify before committing: page loads, sidebar works, all four navigation controls reach their intended views, and the console has no new errors.Remaining Resume and Portfolio demo content is temporary at this stage; this commit is not the publication-ready version.Commit 2 — Add accurate projects and experience contentFiles: index.html, assets/js/script.js, small card/skill CSS changes, README.md, ai-log.md.Replace education, experience, and skills.Add both accurate projects with descriptions.Remove demo projects, fake links, filters, and matching JavaScript.Personalize README and preserve attribution.Complete a template-content audit.Verify before committing: both projects match content-notes.md, no invented responsibilities or ratings appear, and no demo persona remains in active site content.Commit 3 — Improve responsive layout and accessibilityFiles: assets/css/style.css, targeted HTML/JavaScript adjustments, README.md, ai-log.md.Resolve measured narrow-screen issues.Improve focus visibility, control names, active/expanded states, and focus handling.Add reduced-motion support.Verify alternative text and decorative icons.Record actual test results and known limitations.Verify before committing: all five acceptance criteria, keyboard use, local loading, and narrow-screen usability.Do not postpone a necessary error fix merely to keep it in a later commit. Record the actual commit-history URL after these commits exist.5. Technical risks and assumptionsEstablished risks from the sourceNull-element errors: existing JavaScript assumes modal, select, and form elements exist.Navigation coupling: section selection uses button HTML text, while active button styling relies on corresponding positions.Long identity text: desktop CSS forces the name onto one line.Sidebar clipping: fixed maximum heights may not fit modified or wrapped content.Misleading functionality: project links are placeholders and the contact form does not deliver messages.External dependencies: Google Fonts and remotely loaded Ionicons can fail or be blocked.Unsupported content: demo projects, clients, testimonials, and skill percentages cannot simply be relabeled.Assumptions requiring verificationThe PDFs accurately represent the current feature branch; unpushed edits are unknown.Existing assets and license files are present, but their contents have not been inspected.“Present” employment dates remain as approved in content-notes.md; no external verification or reinterpretation is planned.GitHub Pages will serve the existing root index.html; preserve relative asset paths for a repository-subpath deployment.Navigation remains client-side view switching. Browser Back, deep links, and persistence after refresh are not added in this iteration.6. Accessibility, privacy, and functionality concernsAccessibilityCheck against Web Content Accessibility Guidelines 2.1 Level AA expectations:Visible focus for every interactive element.Meaningful names for icon-only sidebar and LinkedIn controls.At least 4.5:1 contrast for normal text, 3:1 for large text, and appropriate non-text contrast for controls.Correct heading hierarchy and understandable active navigation state.Hidden sections must not contain reachable keyboard focus.Decorative images/icons should not repeat surrounding text.Usability at increased zoom and narrow widths.Reduced-motion support.PrivacyPublish only approved content.Do not upload private resumes, PDFs, student identifiers, credentials, or personal contact details.Inspect documentation and evidence screenshots as well as HTML.A public repository exposes committed documents, not just the rendered page.Removing the map and form avoids unnecessary embeds and implied collection of visitor messages.Existing fonts and icon scripts still involve third-party requests; do not describe the site as having no external requests.FunctionalityEmail links depend on a visitor having an email application configured.Project links cannot be tested as working destinations until approved URLs exist.Static project cards are an honest alternative; document the missing external links as a limitation.Browser testing is required before claiming any acceptance criterion passes.7. Testing checklistFive acceptance criteriaCorrect landing identityOpen the site fresh.Confirm “Raj Shekhar Sharma” and “Computer Science Student.”Confirm the browser title is personalized.Capture a screenshot.At least two accurate projectsConfirm both approved projects have titles and descriptions.Compare dates, methods, and components with content-notes.md.Confirm demo screenshots and fake destinations are absent.Capture a screenshot.Correct navigationActivate About, Resume, Portfolio, and Contact using mouse and keyboard.Confirm exactly the intended article and active control change.Repeat after resizing between desktop and mobile.Narrow-screen usabilityTest approximately 320, 375, and 768 CSS-pixel widths, plus desktop.Check name wrapping, sidebar expansion, links, cards, and fixed navigation.Check no unintended horizontal scrolling or covered content.Test 200% zoom and reflow at an effective narrow width.Capture mobile evidence.No template personal informationSearch active source for Richard, demo email/phone, birthday, Sacramento, Sydney, demo education/employment, testimonial names, and demo project names.Inspect every rendered section and image.Review README demo references.Preserve required attribution rather than treating it as leftover persona content.Assignment-required checks Page loads without visible errors. Console has no unexplained errors. Local assets load without missing-file errors. Email and LinkedIn links have correct destinations. Approved project links work, if supplied; otherwise record why cards have no external links. Keyboard navigation and focus order are usable. Images have useful alternative text or are decorative. No secrets or unapproved private information appear in the repository or evidence. Original license and attribution remain. Every AI-generated change is human-reviewed. Review records cover at least HTML content, JavaScript behavior, and CSS responsiveness. ai-log.md contains Question 6 evidence and your Question 7 decisions. Three meaningful implementation commits exist on the feature branch. At least three tests have screenshots or a short recording. Repeat key tests on the actual GitHub Pages URL after merge and deployment.Record result, evidence, and any correction for each test. Do not mark planned tests as passed.8. Approval decisions before implementationPlease review these proposed defaults as part of approving the plan:Section scope: four navigation sections; remove Blog, testimonials, clients, map, form, and project filters.Images: use a text-based initials treatment and text-focused project cards unless you provide approved images.Project destinations: no invented URLs; use non-clickable cards unless approved links are supplied.Resume scope: include all approved professional roles without unsupported duties; include volunteer service, certification, Dean’s List, and languages only if you want that additional detail.Content wording: allow concise paraphrases of content-notes.md without adding new facts.Attribution: retain original license and template credit, even though demo personal information is removed.Scope limitation: no backend, analytics, login, external collection, or new framework.The plan is ready for your review, but implementation should wait until these scope decisions and your Question 7 review are recorded.I have reviewed your implementation plan and documented my human review.I approve the following scope:Preserve the existing overall design and dark theme.Retain About, Resume, Portfolio, and Contact.Remove unsupported testimonials, clients, blog content, and the nonfunctional contact form and map.Use initials instead of the original template profile picture.Use only approved professional information.Include all approved professional roles without inventing responsibilities.Include approved volunteer experience, certifications, awards, and languages during the appropriate implementation stage.Preserve the original license and attribution.Avoid unnecessary cleanup of unused CSS and image assets.I would now like to begin Commit 1 only.Commit message:Update portfolio identity and navigationFor this stage:Update the browser page title.Update the sidebar name and professional role.Replace the template profile picture with a simple initials treatment.Update the approved email, location, and LinkedIn information.Remove unsupported phone and birthday information.Personalize the About section using content-notes.md.Repurpose the service cards as areas of focus.Remove testimonials, clients, and blog sections.Replace the contact form and map with approved contact links.Update the related JavaScript so removing these sections does not cause errors.Ensure the four remaining navigation sections work correctly.Make only the CSS changes necessary for this stage.Do not personalize the Resume or Portfolio sections yet. Those will be completed in Commit 2.Please provide:The files that need to be modified.The exact code changes for each file.Clearly identified original code and replacement code, or complete updated files where appropriate.An explanation of why each change is necessary.Instructions for applying the changes.A testing checklist for Commit 1.Keep the code simple, understandable, and consistent with the existing template.Do not claim that any tests have passed unless they have actually been executed.Do not proceed to Commit 2 or Commit 3 yet.Commit 1 scopeModify these three files:index.htmlassets/js/script.jsassets/css/style.cssThe changes below leave Resume and Portfolio content unchanged. Portfolio filtering remains functional.These are proposed edits for you to apply locally. I have not modified the repository or executed browser tests.1. index.htmlApply the replacements below to the actual source file—not the PDF text, which wraps some source lines.A. Browser titleOriginal<title>vCard - Personal Portfolio</title>Replacement<title>Raj Shekhar Sharma | Portfolio</title>B. Profile picture and identityReplace the existing <figure class="avatar-box"> and <div class="info-content"> blocks inside .sidebar-info.Original<figure class="avatar-box">
  <img src="./assets/images/my-avatar.png" alt="Richard hanrick" width="80">
</figure>

<div class="info-content">
  <h1 class="name" title="Richard hanrick">Richard hanrick</h1>

  <p class="title">Web developer</p>
</div>Replacement<div class="avatar-box avatar-initials" aria-hidden="true">
  RSS
</div>

<div class="info-content">
  <h1 class="name" title="Raj Shekhar Sharma">Raj Shekhar Sharma</h1>

  <p class="title">Computer Science Student</p>
</div>The initials are decorative because the adjacent heading already identifies you.C. Sidebar contact buttonOriginal<button class="info_more-btn" data-sidebar-btn>
  <span>Show Contacts</span>

  <ion-icon name="chevron-down"></ion-icon>
</button>Replacement<button
  class="info_more-btn"
  type="button"
  aria-label="Show contact details"
  aria-expanded="false"
  aria-controls="sidebar-contacts"
  data-sidebar-btn
>
  <span>Show Contacts</span>

  <ion-icon name="chevron-down" aria-hidden="true"></ion-icon>
</button>Also replace this opening tag:Original<div class="sidebar-info_more">Replacement<div class="sidebar-info_more" id="sidebar-contacts">This provides an accessible name even when the visible button text is hidden on narrow screens.D. Sidebar contact listReplace the entire existing <ul class="contacts-list">...</ul> block with:<ul class="contacts-list">

  <li class="contact-item">
    <div class="icon-box">
      <ion-icon name="mail-outline" aria-hidden="true"></ion-icon>
    </div>

    <div class="contact-info">
      <p class="contact-title">Email</p>

      <a href="mailto:rshekhar@umich.edu" class="contact-link">
        rshekhar@umich.edu
      </a>
    </div>
  </li>

  <li class="contact-item">
    <div class="icon-box">
      <ion-icon name="location-outline" aria-hidden="true"></ion-icon>
    </div>

    <div class="contact-info">
      <p class="contact-title">Location</p>

      <address>United States</address>
    </div>
  </li>

</ul>This replaces the demo email and location and removes unsupported phone and birthday information.E. Sidebar social linksReplace the entire existing <ul class="social-list">...</ul> block with:<ul class="social-list">
  <li class="social-item">
    <a
      href="https://www.linkedin.com/in/raj-shekhar-sharma-4b146a139"
      class="social-link"
      aria-label="Raj Shekhar Sharma on LinkedIn"
    >
      <ion-icon name="logo-linkedin" aria-hidden="true"></ion-icon>
    </a>
  </li>
</ul>The link opens in the same tab; no new-window behavior is added.F. NavigationReplace the entire <nav class="navbar">...</nav> block with:<nav class="navbar" aria-label="Portfolio sections">

  <ul class="navbar-list">

    <li class="navbar-item">
      <button
        class="navbar-link active"
        type="button"
        data-nav-link="about"
        aria-controls="about"
        aria-current="page"
      >About</button>
    </li>

    <li class="navbar-item">
      <button
        class="navbar-link"
        type="button"
        data-nav-link="resume"
        aria-controls="resume"
      >Resume</button>
    </li>

    <li class="navbar-item">
      <button
        class="navbar-link"
        type="button"
        data-nav-link="portfolio"
        aria-controls="portfolio"
      >Portfolio</button>
    </li>

    <li class="navbar-item">
      <button
        class="navbar-link"
        type="button"
        data-nav-link="contact"
        aria-controls="contact"
      >Contact</button>
    </li>

  </ul>

</nav>The explicit data-nav-link values remove the dependence on button wording and matching array positions.G. About articleReplace the entire About article, starting at:<article class="about    active" data-page="about">and ending at its matching </article> immediately before the Resume section.Replacement<article class="about active" id="about" data-page="about">

  <header>
    <h2 class="h2 article-title" tabindex="-1">About me</h2>
  </header>

  <section class="about-text" aria-label="Introduction">
    <p>
      I am Raj Shekhar Sharma, a Computer Science student at the
      University of Michigan-Flint. I am pursuing a bachelor's degree
      in Computer Science, with expected graduation in December 2027.
    </p>

    <p>
      My project experience includes human-centered design for a
      shared-living task management system and an Arduino-based solar
      tracking prototype. Through these projects, I have gained
      experience with user interviews, wireframes, Figma prototyping,
      sensors, and servos.
    </p>

    <p>
      As an International Education Programming Assistant at the
      Center for Global Engagement, University of Michigan-Flint,
      I support international student programs, create outreach
      materials, and assist students through communication and
      student-facing support.
    </p>
  </section>

  <section class="service" aria-labelledby="focus-title">

    <h3 class="h3 service-title" id="focus-title">Areas of focus</h3>

    <ul class="service-list">

      <li class="service-item">
        <div class="service-icon-box">
          <img
            src="./assets/images/icon-dev.svg"
            alt=""
            width="40"
          >
        </div>

        <div class="service-content-box">
          <h4 class="h4 service-item-title">Programming</h4>

          <p class="service-item-text">
            My programming skills include Java, C++, and RStudio.
          </p>
        </div>
      </li>

      <li class="service-item">
        <div class="service-icon-box">
          <img
            src="./assets/images/icon-design.svg"
            alt=""
            width="40"
          >
        </div>

        <div class="service-content-box">
          <h4 class="h4 service-item-title">
            User experience research and design
          </h4>

          <p class="service-item-text">
            My experience includes user interviews, affinity
            diagramming, personas, wireframes, Figma prototyping,
            and iterative design.
          </p>
        </div>
      </li>

      <li class="service-item">
        <div class="service-icon-box">
          <img
            src="./assets/images/icon-app.svg"
            alt=""
            width="40"
          >
        </div>

        <div class="service-content-box">
          <h4 class="h4 service-item-title">Hardware prototyping</h4>

          <p class="service-item-text">
            I have worked with Arduino, sensors, servos, LEDs,
            a buzzer, a potentiometer, and manual controls.
          </p>
        </div>
      </li>

      <li class="service-item">
        <div class="service-icon-box">
          <img
            src="./assets/images/icon-design.svg"
            alt=""
            width="40"
          >
        </div>

        <div class="service-content-box">
          <h4 class="h4 service-item-title">
            Communication and student engagement
          </h4>

          <p class="service-item-text">
            I support orientations, workshops, cultural events,
            and engagement initiatives, and create flyers,
            digital graphics, and outreach materials.
          </p>
        </div>
      </li>

    </ul>

  </section>

</article>This also removes all testimonials, the testimonial modal, and clients. Existing service icons are retained as decorative design elements, not representations of additional skills.H. Resume and Portfolio opening tagsChange only their opening tags and article headings. Do not change their content.Resume original<article class="resume" data-page="resume">Replacement<article class="resume" id="resume" data-page="resume">Resume heading replacement<h2 class="h2 article-title" tabindex="-1">Resume</h2>Portfolio original<article class="portfolio" data-page="portfolio">Replacement<article class="portfolio" id="portfolio" data-page="portfolio">Portfolio heading replacement<h2 class="h2 article-title" tabindex="-1">Portfolio</h2>The IDs connect each navigation control to its article. tabindex="-1" allows JavaScript to focus a heading without adding it to the normal Tab sequence.I. Remove BlogDelete the entire article starting with:<article class="blog" data-page="blog">through its matching </article> before the Contact section. Its section comment may also be removed.Do not delete blog image files or unused CSS.J. Contact articleReplace the entire existing Contact article with:<article class="contact" id="contact" data-page="contact">

  <header>
    <h2 class="h2 article-title" tabindex="-1">Contact</h2>
  </header>

  <section class="about-text" aria-labelledby="contact-links-title">

    <h3 class="h3 contact-links-title" id="contact-links-title">
      Get in touch
    </h3>

    <p>
      You can contact me through my professional email or LinkedIn profile.
    </p>

    <ul class="contact-links">
      <li>
        <a href="mailto:rshekhar@umich.edu">
          Email Raj Shekhar Sharma: rshekhar@umich.edu
        </a>
      </li>

      <li>
        <a href="https://www.linkedin.com/in/raj-shekhar-sharma-4b146a139">
          View Raj Shekhar Sharma's LinkedIn profile
        </a>
      </li>
    </ul>

    <p>
      The email link opens your configured email application.
    </p>

  </section>

</article>This removes the incorrect map and the form that did not deliver messages.2. assets/js/script.jsReplace the complete file with the following. This preserves existing Portfolio filtering while removing code for deleted features.'use strict';

// Element toggle function
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};


// Sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
const desktopSidebar = window.matchMedia("(min-width: 1250px)");

const updateSidebarState = function () {
  const expanded = desktopSidebar.matches ||
    sidebar.classList.contains("active");

  sidebarBtn.setAttribute("aria-expanded", String(expanded));
  sidebarBtn.setAttribute(
    "aria-label",
    expanded ? "Hide contact details" : "Show contact details"
  );

  sidebarBtn.querySelector("span").textContent =
    expanded ? "Hide Contacts" : "Show Contacts";
};

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
    updateSidebarState();
  });

  desktopSidebar.addEventListener("change", updateSidebarState);
  updateSidebarState();
}


// Existing Portfolio filter controls
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (
      selectedValue === "all" ||
      selectedValue === filterItems[i].dataset.category
    ) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};

if (select && selectValue) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });

  for (let i = 0; i < selectItems.length; i++) {
    selectItems[i].addEventListener("click", function () {
      const selectedValue = this.innerText.toLowerCase();

      selectValue.innerText = this.innerText;
      elementToggleFunc(select);
      filterFunc(selectedValue);
    });
  }
}

let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();

    if (selectValue) {
      selectValue.innerText = this.innerText;
    }

    filterFunc(selectedValue);

    if (lastClickedBtn) {
      lastClickedBtn.classList.remove("active");
    }

    this.classList.add("active");
    lastClickedBtn = this;
  });
}


// Page navigation
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const target = this.dataset.navLink;
    const targetPage = document.getElementById(target);

    if (!targetPage || !targetPage.hasAttribute("data-page")) {
      return;
    }

    for (let j = 0; j < pages.length; j++) {
      pages[j].classList.toggle("active", pages[j] === targetPage);
    }

    for (let j = 0; j < navigationLinks.length; j++) {
      const active = navigationLinks[j] === this;

      navigationLinks[j].classList.toggle("active", active);

      if (active) {
        navigationLinks[j].setAttribute("aria-current", "page");
      } else {
        navigationLinks[j].removeAttribute("aria-current");
      }
    }

    const heading = targetPage.querySelector(".article-title");

    if (heading) {
      heading.focus({ preventScroll: true });
    }

    window.scrollTo(0, 0);
  });
}Why this replacement is necessaryDeleted modal elements no longer have event listeners attached to them.Deleted contact form elements are no longer referenced.Blog removal no longer risks position-dependent navigation mistakes.Navigation targets are explicit.Focus moves to the newly displayed section heading.Sidebar expanded state reflects both its mobile toggle and desktop presentation.Portfolio filtering is retained, including the existing consistently misspelled data-selecct-value attribute.This remains a small static-site script, with no framework or new dependency.3. assets/css/style.cssKeep the existing stylesheet, including its attribution comment. Append this block at the end:/*-----------------------------------*\
  #PORTFOLIO IDENTITY AND CONTACT
\*-----------------------------------*/

.avatar-initials {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--orange-yellow-crayola);
  font-size: 26px;
  font-weight: var(--fw-600);
}

.info-content {
  min-width: 0;
}

.info-content .name {
  white-space: normal;
  overflow-wrap: anywhere;
}

.info-content .title {
  width: fit-content;
  max-width: 100%;
}

.contact-info .contact-link {
  white-space: normal;
  overflow-wrap: anywhere;
}

.service-item-text {
  font-weight: var(--fw-300);
}

.contact-links-title {
  margin-bottom: 15px;
}

.contact-links {
  margin-bottom: 20px;
}

.contact-links li + li {
  margin-top: 12px;
}

.contact-links a {
  color: var(--orange-yellow-crayola);
  text-decoration: underline;
  overflow-wrap: anywhere;
}

.contact-links a:focus-visible,
.social-link:focus-visible,
.navbar-link:focus-visible,
.info_more-btn:focus-visible {
  outline: 2px solid var(--orange-yellow-crayola);
  outline-offset: 4px;
}

@media (min-width: 580px) {
  .avatar-initials {
    width: 120px;
    height: 120px;
    font-size: 36px;
  }
}

@media (min-width: 1250px) {
  .avatar-initials {
    width: 150px;
    height: 150px;
    font-size: 44px;
  }
}Why these CSS changes are necessaryInitials occupy the same approximate space as the original avatar at existing breakpoints.Your longer name and professional role can wrap.The approved email can wrap instead of being truncated on desktop.Contact links remain readable against the dark background.Newly retained controls have visible keyboard focus.The existing undefined --fw-3 service-text weight is overridden with the template’s valid --fw-300.No unused styles or assets are deleted.4. Applying the changesConfirm you are in your repository and on the approved branch:git status
git branch --show-currentThe branch should be:feature/portfolio-personalizationIf necessary, switch branches:git switch feature/portfolio-personalizationReview any existing local changes before editing. Do not overwrite unrelated work.Apply the HTML replacements, replace the JavaScript file, and append the CSS block.Review the diff:git diff -- index.html assets/js/script.js assets/css/style.css
git diff --checkRun the checks below in a browser. You can open index.html directly or use your existing local preview setup.Save an accurate summary of the edits and actual test outcomes in your assignment AI-use record. If you update ai-log.md, review and stage it separately.Once you have reviewed and tested the changes, create the commit:git add index.html assets/js/script.js assets/css/style.css
git commit -m "Update portfolio identity and navigation"Record the actual commit identifier:git log -1 --onelineThese commands do not merge or deploy the site.5. Commit 1 testing checklistStatus: not executed. Record pass/fail and evidence only after performing each check.Identity and approved content Browser title reads Raj Shekhar Sharma | Portfolio. Sidebar displays your correct name and Computer Science Student. RSS appears instead of the demo profile image. Email is rshekhar@umich.edu. Location is United States. LinkedIn links point to the approved URL. Template phone and birthday are absent. About text and all four focus cards match content-notes.md.Removed sections and JavaScript Blog navigation and article are absent. Testimonials, modal, and clients are absent. Contact map and form are absent. Browser console has no unexplained errors on load or interaction. Existing Portfolio filters still show the expected demo categories.Navigation and contact About is the initial visible article. About, Resume, Portfolio, and Contact each show the correct article. Exactly one article and navigation button are active. Keyboard users can activate navigation with Enter or Space. Focus reaches the newly displayed heading. Email link invokes the configured email handler, or its destination is verified if no handler is configured. LinkedIn link opens the intended profile. Contact page does not imply that messages are sent by the website.Narrow-screen checks Test approximately 320 and 375 CSS-pixel widths. Name, role, and email remain readable. Sidebar expands and collapses without clipping contact details. Contact button changes between Show and Hide Contacts. Four-button navigation remains usable. No unintended horizontal scrolling occurs. Fixed bottom navigation does not obscure the last contact text. Check desktop layout, including the always-visible sidebar contacts.Scope and review Resume content remains unchanged, apart from its article ID and focusable heading. Portfolio content remains unchanged, apart from its article ID and focusable heading. License files and CSS attribution are untouched. No unrelated CSS or image cleanup appears in the diff. git diff --check reports no whitespace problems. Capture identity, navigation, and narrow-screen evidence if useful for the assignment.Expected stage limitation: the final “no template personal information remains” criterion is not yet satisfied, because Resume and Portfolio personalization is intentionally deferred to Commit 2. This commit should not be treated as the publication-ready portfolio.We have successfully completed Implementation Commit 1.Commit ID: ba82151Commit message: Update portfolio identity and navigationI have reviewed the changes, tested the website locally, corrected whitespace issues, and pushed the commit to the feature/portfolio-personalization branch.Now proceed with Implementation Commit 2 — Resume and Portfolio personalization.Requirements:Replace the original Resume content with my actual education, professional experience, volunteering, certifications, achievements, languages, and technical skills from content-notes.md.Group skills into meaningful categories instead of using arbitrary percentage-based progress bars.Include only my two approved projects:Fair Task Management System — CHOREOGRAPHEDArduino Solar Tracking ProjectRemove the original demonstration projects and unnecessary portfolio filters.Remove JavaScript dependencies associated with the deleted filters.Do not invent project links, images, responsibilities, dates, achievements, or technical skills.Preserve the existing dark theme, responsive layout, personalized About section, Contact section, and navigation functionality.Maintain keyboard accessibility and avoid JavaScript errors.Do not modify the LICENSE or introduce new dependencies.Limit implementation changes to index.html, assets/js/script.js, and assets/css/style.css.Before implementation, explain the proposed changes, assumptions, potential risks, and recommended tests.Please provide complete replacement files rather than individual code snippets so I can review and apply them locally.If you need my latest files, ask me to upload them before generating the implementation.Please upload your latest index.html, assets/js/script.js, and assets/css/style.css from commit ba82151 before I generate complete replacement files. The original snapshot predates Commit 1, and your locally reviewed files may differ from the proposed edits. Using them will preserve your corrections and avoid overwriting approved work.Proposed Commit 2 changesindex.htmlReplace demo Resume content with approved information from content-notes.md:Education and expected graduation.All four professional roles and their supplied dates.Responsibilities only for International Education Programming Assistant.Volunteer experience.Heartsaver First Aid CPR AED certification.Dean’s List recognition, without invented semesters.Languages and approved proficiency levels.Replace percentage-based skill bars with grouped lists:Programming.User experience research and design.Hardware and prototyping.Tools.Additional research and organizational skills.Replace the nine demonstration projects with two non-clickable project cards:Fair Task Management System — CHOREOGRAPHED, 2025.Arduino Solar Tracking Project, 2025.Include accurate project types and descriptions without invented links or images.Remove both desktop and mobile portfolio filters.Preserve Commit 1’s About, Contact, identity, and navigation.assets/js/script.jsRemove filter/select variables, functions, and event listeners.Retain sidebar behavior, accessible expanded-state updates, and four-section navigation.Preserve heading focus handling and explicit navigation targets.assets/css/style.cssAdd only targeted styles needed for grouped skills, supplementary Resume content, and text-only project cards.Retain existing responsive breakpoints and dark-theme styling.Avoid clickable cursors or hover effects on non-interactive cards.Leave unrelated unused CSS and image assets untouched.AssumptionsThe previously supplied content-notes.md remains unchanged and approved.Employment dates labeled “Present” will remain exactly as supplied.Roles without supplied responsibilities will show only their title, organization, and dates.Dean’s List will be described as three recognitions, without semesters or dates.Certifications will not receive an invented issuer, issue date, or expiration date.Project cards will contain no images or links because none have been approved.Only the three requested files will change; no dependencies or license changes are needed.Potential risksLonger Resume content: additional sections may expose spacing or narrow-screen wrapping issues.Existing card selectors: some Portfolio styles target anchors; text-only cards need targeted styling without fake links.Filter removal: HTML and JavaScript must be updated together to avoid references to deleted controls.Misleading skill categorization: RStudio will remain represented as supplied in your notes, without implying an unsupported proficiency level.Content completeness versus invention: missing dates, duties, and certification details must remain absent rather than being filled in.Preserving reviewed work: complete replacement files must be based on your latest files, not reconstructed from the earlier snapshot.Recommended testsAfter applying the replacements locally:Confirm every Resume entry matches content-notes.md.Confirm all approved roles, volunteering, certification, recognition, languages, and skill categories appear.Confirm no numerical skill ratings remain.Confirm exactly two approved projects appear, each with a title, year, type, and accurate description.Confirm project cards have no fake links, demo screenshots, or misleading interactive styling.Confirm all Portfolio filters are removed.Test all four navigation controls with mouse and keyboard.Test sidebar expansion and collapse.Check the browser console for unexplained errors.Test approximately 320, 375, 768 CSS-pixel widths and a desktop viewport.Check long headings, skill lists, and project descriptions for overflow.Search active HTML for remaining demo identity, education, employment, and project content.Review the diff to verify About, Contact, navigation, and license remain preserved.Run git diff --check before committing.Once you provide the latest files, I’ll return complete replacement versions of all three, an explanation of the changes, application instructions, and a Commit 2 checklist. No tests have been executed by me, and Commit 3 remains out of scope.

'use strict';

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
}

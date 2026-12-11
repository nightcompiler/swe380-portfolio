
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
}

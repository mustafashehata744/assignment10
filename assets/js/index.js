/* =========================================================
   Portfolio interactions
   Every selector here matches the markup in index.html.
   ========================================================= */

/* ---------- Active nav link while scrolling ---------- */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

/* ---------- Dark / light theme ---------- */
const themeToggleBtn = document.getElementById("theme-toggle-button");
const htmlElement = document.documentElement;

function applyTheme(theme) {
  if (theme === "light") {
    htmlElement.classList.remove("dark");
  } else {
    htmlElement.classList.add("dark");
  }
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
}

applyTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = htmlElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  });
}

/* ---------- Portfolio filter ---------- */
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const filterCategory = btn.getAttribute("data-filter");

    portfolioItems.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");
      if (filterCategory === "all" || itemCategory === filterCategory) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  });
});

/* ---------- Testimonials carousel ---------- */
const carousel = document.getElementById("testimonials-carousel");
const slides = document.querySelectorAll(".testimonial-card");
const prevBtn = document.getElementById("prev-testimonial");
const nextBtn = document.getElementById("next-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");
let currentSlide = 0;

function visibleSlides() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function maxSlide() {
  return Math.max(0, slides.length - visibleSlides());
}

function showSlide(index) {
  if (!carousel || slides.length === 0) return;

  currentSlide = Math.min(Math.max(index, 0), maxSlide());

  const step = 100 / visibleSlides();
  const isRtl = getComputedStyle(carousel).direction === "rtl";
  const shift = currentSlide * step * (isRtl ? 1 : -1);

  carousel.style.transform = `translateX(${shift}%)`;

  indicators.forEach((dot, i) => {
    const on = i === currentSlide;
    dot.setAttribute("aria-selected", on ? "true" : "false");
    dot.classList.toggle("bg-accent", on);
    dot.classList.toggle("bg-slate-400", !on);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
}

indicators.forEach((dot) => {
  dot.addEventListener("click", () => {
    showSlide(Number(dot.getAttribute("data-index")));
  });
});

window.addEventListener("resize", () => showSlide(currentSlide));

showSlide(0);

/* ---------- Settings panel ---------- */
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
const resetSettings = document.getElementById("reset-settings");

function setSettingsOpen(open) {
  if (!settingsSidebar || !settingsToggle) return;
  settingsSidebar.classList.toggle("translate-x-full", !open);
  settingsSidebar.setAttribute("aria-hidden", open ? "false" : "true");
  settingsToggle.setAttribute("aria-expanded", open ? "true" : "false");
}

if (settingsToggle) settingsToggle.addEventListener("click", () => setSettingsOpen(true));
if (closeSettings) closeSettings.addEventListener("click", () => setSettingsOpen(false));

const fontFamilies = {
  alexandria: "Alexandria, sans-serif",
  tajawal: "Tajawal, sans-serif",
  cairo: "Cairo, sans-serif",
};

const fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const key = option.getAttribute("data-font");
    const family = fontFamilies[key] || "Tajawal, sans-serif";

    document.body.style.fontFamily = family;
    localStorage.setItem("customFont", key);

    fontOptions.forEach((other) => {
      other.classList.remove("active");
      other.setAttribute("aria-checked", "false");
    });
    option.classList.add("active");
    option.setAttribute("aria-checked", "true");
  });
});

const savedFont = localStorage.getItem("customFont");
if (savedFont) {
  document.body.style.fontFamily = fontFamilies[savedFont] || "Tajawal, sans-serif";
  fontOptions.forEach((option) => {
    const on = option.getAttribute("data-font") === savedFont;
    option.classList.toggle("active", on);
    option.setAttribute("aria-checked", on ? "true" : "false");
  });
}

if (resetSettings) {
  resetSettings.addEventListener("click", () => {
    localStorage.removeItem("customFont");
    localStorage.removeItem("theme");
    document.body.style.fontFamily = "";
    applyTheme("dark");
    fontOptions.forEach((option) => {
      const isDefault = option.getAttribute("data-font") === "tajawal";
      option.classList.toggle("active", isDefault);
      option.setAttribute("aria-checked", isDefault ? "true" : "false");
    });
  });
}

/* ---------- Scroll to top ---------- */
const scrollTopBtn = document.getElementById("scroll-to-top");

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    const show = window.pageYOffset > 300;
    scrollTopBtn.classList.toggle("opacity-0", !show);
    scrollTopBtn.classList.toggle("invisible", !show);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Custom selects in the contact form ---------- */
const customSelects = document.querySelectorAll(".custom-select");

function closeAllSelects(except) {
  customSelects.forEach((select) => {
    if (select === except) return;
    const box = select.parentElement.querySelector(".custom-options");
    if (box) box.classList.add("hidden");
    select.setAttribute("aria-expanded", "false");
  });
}

customSelects.forEach((select) => {
  const box = select.parentElement.querySelector(".custom-options");
  const selectedText = select.querySelector(".selected-text");
  if (!box) return;

  select.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = box.classList.contains("hidden");
    closeAllSelects(select);
    box.classList.toggle("hidden", !willOpen);
    select.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  select.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select.click();
    }
    if (event.key === "Escape") {
      box.classList.add("hidden");
      select.setAttribute("aria-expanded", "false");
    }
  });

  box.querySelectorAll(".custom-option").forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      const value = option.getAttribute("data-value");
      if (selectedText) selectedText.textContent = value;
      select.setAttribute("data-value", value);
      box.classList.add("hidden");
      select.setAttribute("aria-expanded", "false");
    });
  });
});

document.addEventListener("click", () => closeAllSelects(null));

/* ---------- Contact form ---------- */
const contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.querySelector("#full-name").value.trim();
    const email = contactForm.querySelector("#email").value.trim();
    const phoneInput = contactForm.querySelector("#phone");
    const details = contactForm.querySelector("#project-details").value.trim();
    const projectType = contactForm.querySelector('[data-name="project-type"]').getAttribute("data-value");
    const budget = contactForm.querySelector('[data-name="budget"]').getAttribute("data-value");

    const lines = [
      "الاسم: " + name,
      "البريد: " + email,
      "الهاتف: " + (phoneInput ? phoneInput.value.trim() : ""),
      "نوع المشروع: " + (projectType || "غير محدد"),
      "الميزانية: " + (budget || "غير محدد"),
      "",
      details,
    ];

    const mailto =
      "mailto:mustafaalkingshehata@gmail.com?subject=" +
      encodeURIComponent("رسالة من موقع البورتفوليو - " + name) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    window.location.href = mailto;

    contactForm.reset();
  });
}

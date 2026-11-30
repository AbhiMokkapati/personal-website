// Mobile nav toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function setNavOpen(open) {
  if (!hamburger || !navLinks) return;
  navLinks.classList.toggle("show", open);
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  hamburger.innerHTML = open
    ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
    : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}

if (hamburger && navLinks) {
  setNavOpen(false);
  hamburger.addEventListener("click", () => setNavOpen(!navLinks.classList.contains("show")));
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setNavOpen(false)));
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("show") && !navLinks.contains(e.target) && !hamburger.contains(e.target)) setNavOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("show")) {
      setNavOpen(false);
      hamburger.focus();
    }
  });
}

// Async form submit (Formspree): sending state, visible error, focus on success
document.querySelectorAll("form[data-async-form]").forEach((form) => {
  const confirmation = document.getElementById(form.dataset.confirm);
  const error = form.querySelector(".form-error");
  const submit = form.querySelector('button[type="submit"]');
  const submitHTML = submit.innerHTML;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (error) error.hidden = true;
    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    } catch {
      if (error) error.hidden = false;
    } finally {
      submit.disabled = false;
      submit.innerHTML = submitHTML;
    }
  });

  confirmation?.querySelector("[data-send-another]")?.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    confirmation.hidden = true;
    form.querySelector("input, textarea")?.focus();
  });
});

// Pause/play for auto-scrolling photo strips (WCAG 2.2.2)
document.querySelectorAll("[data-strip-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const paused = btn.closest(".photo-strip").classList.toggle("paused");
    btn.setAttribute("aria-pressed", String(paused));
    btn.innerHTML = paused
      ? '<i class="fa-solid fa-play" aria-hidden="true"></i> Play'
      : '<i class="fa-solid fa-pause" aria-hidden="true"></i> Pause';
  });
});

// Scroll-reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

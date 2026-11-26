(() => {
  "use strict";

  // 1. Mobile Navigation Drawer
  const toggleBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });
  }

  // 2. Subtle Scroll Reveal
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // 3. Project Filters (projets.html)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        projectCards.forEach((card) => {
          const match = filter === "all" || card.dataset.category.includes(filter);
          card.hidden = !match;
        });
      });
    });
  }

  // 4. Contact Form Validation & Feedback (contact.html)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.querySelector("#name").value.trim();
      const email = contactForm.querySelector("#email").value.trim();
      const message = contactForm.querySelector("#message").value.trim();

      if (!name || !email || !email.includes("@") || !message) {
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Merci de renseigner votre nom, une adresse email valide et un message.";
        return;
      }

      formStatus.className = "form-status is-success";
      formStatus.textContent =
        "Votre demande a bien été enregistrée. L'équipe MPIXEL AGENCY vous répondra sous 24 à 48 heures ouvrées.";
      contactForm.reset();
    });
  }
})();

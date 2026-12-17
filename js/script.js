// Mobile navigation and demo contact form interactions.
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after a visitor chooses a section.
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = {
    name: {
      input: document.querySelector("#name"),
      error: document.querySelector("#name-error"),
      message: "Please enter your name."
    },
    email: {
      input: document.querySelector("#email"),
      error: document.querySelector("#email-error"),
      message: "Please enter a valid email address."
    },
    message: {
      input: document.querySelector("#message"),
      error: document.querySelector("#message-error"),
      message: "Please add a short message."
    }
  };

  function validateField(fieldName) {
    const field = fields[fieldName];
    const value = field.input.value.trim();
    let errorText = "";

    if (!value) {
      errorText = fieldName === "email" ? "Please enter your email address." : field.message;
    } else if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errorText = field.message;
    }

    field.error.textContent = errorText;
    field.input.classList.toggle("invalid", Boolean(errorText));
    field.input.setAttribute("aria-invalid", String(Boolean(errorText)));
    return !errorText;
  }

  Object.keys(fields).forEach((fieldName) => {
    fields[fieldName].input.addEventListener("input", () => validateField(fieldName));
    fields[fieldName].input.addEventListener("blur", () => validateField(fieldName));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Object.keys(fields).map(validateField).every(Boolean);
    const status = document.querySelector("#form-status");

    if (!isValid) {
      status.textContent = "Please correct the highlighted fields and try again.";
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // This is deliberately a demo response; no data is sent or stored.
    status.textContent = "Thanks! Your demo message passed validation. Nothing was sent or stored.";
    contactForm.reset();
    Object.values(fields).forEach((field) => {
      field.error.textContent = "";
      field.input.classList.remove("invalid");
      field.input.setAttribute("aria-invalid", "false");
    });
  });
}

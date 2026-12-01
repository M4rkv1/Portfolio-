document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu");
  const nav = document.getElementById("nav");
  const main = document.querySelector("main");
  const navLinks = document.querySelectorAll(".tabs a");
  const contactForm = document.querySelector(".contact-form");

  // 1. Sidebar Toggle (#menu button)
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      document.body.classList.toggle("nav-collapsed");
      nav.classList.toggle("open");
    });
  }

  // 2. Smooth Scroll inside <main> & Active Tab Highlighting
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      const targetSection = document.querySelector(targetId);
      if (targetSection && main) {
        e.preventDefault();
        main.scrollTo({
          top: targetSection.offsetTop - main.offsetTop,
          behavior: "smooth",
        });

        // Close mobile drawer after clicking a link
        nav.classList.remove("open");
      }
    });
  });

  // Update active link on scroll inside <main>
  if (main && navLinks.length > 0) {
    main.addEventListener("scroll", () => {
      let currentId = "";

      navLinks.forEach((link) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) return;
        const section = document.querySelector(targetId);

        if (section) {
          const sectionTop = section.offsetTop - main.offsetTop - 60;
          if (main.scrollTop >= sectionTop) {
            currentId = targetId;
          }
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === currentId);
      });
    });
  }

  // 3. Functional Contact Form with Validation & Status Feedback
  if (contactForm) {
    // Create a status feedback element below the button
    const statusMsg = document.createElement("p");
    statusMsg.className = "form-status";
    statusMsg.setAttribute("aria-live", "polite");
    contactForm.appendChild(statusMsg);

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = contactForm.querySelector('input[type="text"]');
      const emailInput = contactForm.querySelector('input[type="email"]');
      const messageInput = contactForm.querySelector("textarea");
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        statusMsg.textContent = "Please fill out all fields.";
        statusMsg.className = "form-status error";
        return;
      }

      // Simulate sending state
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusMsg.textContent = "";

      setTimeout(() => {
        statusMsg.textContent = `Thanks, ${name}! Your message has been sent.`;
        statusMsg.className = "form-status success";
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        // Clear status message after 5 seconds
        setTimeout(() => {
          statusMsg.textContent = "";
        }, 5000);
      }, 700);
    });
  }
});
// 1. Scroll Progress Bar (smooth follow-through)
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
});

// 2. Pose-to-Pose Scroll Reveal via IntersectionObserver
const revealElements = document.querySelectorAll(".pose-reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 3. Staging the Focus: Cursor Spotlight on Project Cards
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// 4. Project Category Filter with Pose-to-Pose Re-entry
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      if (match) {
        card.classList.remove("hidden", "is-visible");
        // Reflow trigger taaki pose-to-pose animation dubara play ho
        void card.offsetWidth;
        card.classList.add("is-visible");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 5. One-Click Copy Email (Recruiter-friendly UX)
const copyBtn = document.getElementById("copyEmailBtn");
const copyStatus = document.getElementById("copyStatus");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = `Copied: ${email}`;
      copyBtn.textContent = "Email Copied ✓";
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
        copyStatus.textContent = "";
      }, 2500);
    } catch {
      copyStatus.textContent = `Email: ${email}`;
    }
  });
}

// 6. Feedback Form Submit (AJAX via Formspree)
const feedbackForm = document.getElementById("feedbackForm");
const formStatus = document.getElementById("formStatus");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = feedbackForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    try {
      const response = await fetch(feedbackForm.action, {
        method: feedbackForm.method,
        body: new FormData(feedbackForm),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        formStatus.textContent = "Thanks for the feedback! Message sent ✓";
        feedbackForm.reset();
      } else {
        formStatus.textContent = "Something went wrong. Please email me directly.";
      }
    } catch {
      formStatus.textContent = "Network error. Please try again later.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}
(function () {
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("kindle_folio_theme");
  const savedFont = localStorage.getItem("kindle_folio_font");
  const savedSize = localStorage.getItem("kindle_folio_size");

  if (savedTheme && ["paper", "sepia", "night"].includes(savedTheme)) {
    html.setAttribute("data-theme", savedTheme);
  }
  if (savedFont === "sans") {
    document.body.style.fontFamily = "var(--font-sans)";
  }
  if (savedSize) {
    html.style.setProperty("--base-size", `${savedSize}px`);
  }

  document.querySelectorAll("[data-theme-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.themeBtn === html.getAttribute("data-theme"));
    btn.addEventListener("click", () => {
      const theme = btn.dataset.themeBtn;
      html.setAttribute("data-theme", theme);
      localStorage.setItem("kindle_folio_theme", theme);
      document.querySelectorAll("[data-theme-btn]").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll("[data-font-btn]").forEach(btn => {
    const current = savedFont || "serif";
    btn.classList.toggle("active", btn.dataset.fontBtn === current);
    btn.addEventListener("click", () => {
      const font = btn.dataset.fontBtn;
      document.body.style.fontFamily = font === "sans"
        ? "var(--font-sans)"
        : "var(--font-body)";
      localStorage.setItem("kindle_folio_font", font);
      document.querySelectorAll("[data-font-btn]").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  document.querySelectorAll("[data-size-btn]").forEach(btn => {
    const current = savedSize || "16.5";
    btn.classList.toggle("active", btn.dataset.sizeBtn === current);
    btn.addEventListener("click", () => {
      const size = btn.dataset.sizeBtn;
      html.style.setProperty("--base-size", `${size}px`);
      localStorage.setItem("kindle_folio_size", size);
      document.querySelectorAll("[data-size-btn]").forEach(b => b.classList.toggle("active", b === btn));
    });
  });

  // Print / Save PDF
  document.querySelectorAll("[data-print]").forEach(btn => {
    btn.addEventListener("click", () => window.print());
  });

  // Direct Correspondence Form ("Leave a Note")
  // Sends directly via FormSubmit (no Gmail redirect, no signup needed).
  // Note: On the very first live submission over http/https, FormSubmit sends a 1-time
  // activation link to chandranihal99@gmail.com. After clicking it once, all notes arrive automatically.
  const CONTACT_ENDPOINT = "https://formsubmit.co/ajax/chandranihal99@gmail.com";
  const RECIPIENT_EMAIL = "chandranihal99@gmail.com";
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const statusBox = document.getElementById("form-status");
    const sendBtn = document.getElementById("send-note-btn");

    const showStatus = (message, copyText) => {
      statusBox.textContent = message;
      if (copyText) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.textContent = "Copy note";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(copyText);
            showToast("Note copied to clipboard");
          } catch {
            showToast("Please copy the text manually");
          }
        });
        statusBox.appendChild(copyBtn);
      }
      statusBox.classList.add("show");
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        showStatus("Please fill in your name, return email, and message before sending.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter a valid return email address.");
        return;
      }

      const formattedBody = `${message}\n\n— ${name}\nReply to: ${email}`;

      if (location.protocol === "file:") {
        showStatus(
          "Direct sending requires hosting the site on http/https (like GitHub Pages, Netlify, or Vercel). For local testing, you can copy your note here.",
          formattedBody
        );
        return;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = "Sending…";
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Note from ${name}`,
            _template: "table"
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.ok === false) {
          throw new Error(data.message || data.error?.message || "Delivery failed");
        }
        contactForm.reset();
        const needsActivation = typeof data.message === "string" && /activat/i.test(data.message);
        showStatus(
          needsActivation
            ? "Almost done — check chandranihal99@gmail.com to click the one-time FormSubmit activation link. Future notes will arrive automatically."
            : "Note sent directly — thank you for writing. I'll reply soon."
        );
        showToast(needsActivation ? "Check email to activate form" : "Note sent");
      } catch (err) {
        showStatus(
          `Could not send automatically right now (${err.message || "network error"}). Copy your note or email ${RECIPIENT_EMAIL} directly.`,
          formattedBody
        );
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send Note →";
      }
    });
  }

  // Resume Download Confirmation Modal (Book Appendix Analogy)
  const RESUME_FILE = "NIHAL_CHANDRA.pdf";
  const resumeTriggers = document.querySelectorAll("[data-resume-trigger]");
  if (resumeTriggers.length) {
    const backdrop = document.createElement("div");
    backdrop.className = "resume-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "resume-modal-title");
    backdrop.innerHTML = `
      <div class="resume-modal">
        <div class="resume-modal-kicker">Appendix · Loose-Leaf Edition</div>
        <h2 id="resume-modal-title">Keep a copy between the pages?</h2>
        <p>
          Think of this as the single-page pocket summary tucked at the back of the book.
          Download <code>${RESUME_FILE}</code> to read offline and know more about me?
        </p>
        <div class="resume-modal-actions">
          <button class="btn btn-primary" id="resume-yes" type="button">Yes, Download</button>
          <button class="btn btn-secondary" id="resume-no" type="button">No, Keep Reading</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const openModal = () => backdrop.classList.add("open");
    const closeModal = () => backdrop.classList.remove("open");

    resumeTriggers.forEach(btn => btn.addEventListener("click", openModal));
    backdrop.querySelector("#resume-no").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });

    backdrop.querySelector("#resume-yes").addEventListener("click", async () => {
      closeModal();
      try {
        if (location.protocol === "http:" || location.protocol === "https:") {
          const res = await fetch(RESUME_FILE);
          if (!res.ok) throw new Error("fetch failed");
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = RESUME_FILE;
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1500);
        } else {
          // Local file:// fallback: hidden anchor with download + blank target so portfolio stays visible
          const link = document.createElement("a");
          link.href = RESUME_FILE;
          link.download = RESUME_FILE;
          link.rel = "noopener";
          link.target = "_blank";
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
        showToast(`Downloading ${RESUME_FILE}…`);
      } catch {
        const link = document.createElement("a");
        link.href = RESUME_FILE;
        link.download = RESUME_FILE;
        link.target = "_blank";
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast(`Opening download for ${RESUME_FILE}…`);
      }
    });
  }

  // Toast helper for copy actions
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  document.querySelectorAll("[data-copy]").forEach(el => {
    el.addEventListener("click", async () => {
      const val = el.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Reading progress bar & active chapter spy
  const topBar = document.getElementById("reading-progress");
  const spineBar = document.getElementById("spine-bar-fill");
  const readPct = document.getElementById("read-pct");
  const chapters = [...document.querySelectorAll("section.chapter")];
  const navLinks = [...document.querySelectorAll(".chapter-link[href^='#']")];

  function updateProgress() {
    const scrollTop = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / total) * 100))) : 100;
    if (topBar) topBar.style.width = `${pct}%`;
    if (spineBar) spineBar.style.width = `${pct}%`;
    if (readPct) readPct.textContent = `${pct}%`;

    if (chapters.length && navLinks.length) {
      let activeId = chapters[0].id;
      for (const ch of chapters) {
        if (ch.getBoundingClientRect().top <= 170) activeId = ch.id;
      }
      navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
    }
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();

(() => {
  const root = document.documentElement;
  const nav = document.getElementById("nav");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");

  const storedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = storedTheme || (prefersLight ? "light" : "dark");
  root.setAttribute("data-theme", initialTheme);

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  menuToggle?.addEventListener("click", () => {
    const open = navLinks?.classList.toggle("open");
    menuToggle.classList.toggle("open", !!open);
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-label", "Open menu");
    });
  });

  const onScroll = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const sections = [...document.querySelectorAll("section[id], header[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];

  const setActive = () => {
    const y = window.scrollY + 120;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };
  setActive();
  window.addEventListener("scroll", setActive, { passive: true });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".project").forEach((project) => {
      project.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const bounds = project.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        project.style.setProperty("--pointer-x", `${x}%`);
        project.style.setProperty("--pointer-y", `${y}%`);
      });

      project.addEventListener("pointerleave", () => {
        project.style.removeProperty("--pointer-x");
        project.style.removeProperty("--pointer-y");
      });
    });
  }

  const revealTargets = document.querySelectorAll(
    ".section-title, .about-grid, .expertise-card, .project, .skill-group, .edu-item, .contact-inner"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("visible", entry.isIntersecting);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();

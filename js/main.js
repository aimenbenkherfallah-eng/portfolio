/* ==========================================================================
   Portfolio — Benkherfallah Aimen — interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Year ----------
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Sticky nav ----------
  const nav = document.getElementById("nav");
  const backToTop = document.getElementById("backToTop");
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("visible", y > 500);
    updateActiveLink();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Mobile nav ----------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open);
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  // ---------- Active nav link ----------
  const sections = document.querySelectorAll("main section[id]");
  const linkMap = {};
  navLinks.querySelectorAll("a.nav-link").forEach((a) => {
    linkMap[a.getAttribute("href").slice(1)] = a;
  });

  function updateActiveLink() {
    let current = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.querySelectorAll("a.nav-link").forEach((a) =>
      a.classList.remove("active")
    );
    if (linkMap[current]) linkMap[current].classList.add("active");
  }

  // ---------- Typing effect ----------
  const roles = [
    "AI Student @ USTHB",
    "MERN Stack Developer",
    "Full-Stack Freelancer",
    "AI & Web Enthusiast",
  ];
  const typeEl = document.getElementById("typeWriter");
  let roleIdx = 0,
    charIdx = 0,
    deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      typeEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 65);
    } else {
      typeEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 32);
    }
  }
  type();

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll(".reveal");

  // Manual viewport check — works even if IntersectionObserver doesn't fire.
  function revealInView() {
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh - 40 && r.bottom > 0) el.classList.add("visible");
    });
  }

  if ("IntersectionObserver" in window) {
    try {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } catch (err) {
      revealInView();
    }
    // Fallbacks: ensure anything already in the viewport shows up right away.
    window.addEventListener("load", () => requestAnimationFrame(revealInView));
    window.addEventListener("scroll", revealInView, { passive: true });
    revealInView();
  } else {
    // No IntersectionObserver support: just show everything.
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Animated counters ----------
  const counters = document.querySelectorAll(".fact-num");
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    let val = 0;
    const step = Math.max(1, Math.round(target / 60));
    const tick = () => {
      val += step;
      if (val >= target) {
        el.textContent = target;
        return;
      }
      el.textContent = val;
      requestAnimationFrame(tick);
    };
    tick();
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  // ---------- Skill bars ----------
  const bars = document.querySelectorAll(".bar-fill");
  if ("IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((b) => barObserver.observe(b));
  } else {
    bars.forEach((b) => (b.style.width = b.dataset.width));
  }

  // ---------- Contact form ----------
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject") || "Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:aimenbenkherfallah@gmail.com?subject=${subject}&body=${body}`;
  });
});

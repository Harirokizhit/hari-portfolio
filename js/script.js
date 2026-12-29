// Lightweight interactions: reveal-on-scroll, typewriter and email handoff.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // The resume lists one professional title; rotate through related role descriptors.
  const typeTarget = document.getElementById("typewriter");
  const roles = ["Full-Stack Web Developer", "Laravel & PHP Developer", "AI Integration Developer"];
  if (typeTarget && !reducedMotion) {
    let roleIndex = 0, charIndex = roles[0].length, deleting = true;
    const tick = () => {
      const current = roles[roleIndex];
      if (deleting) {
        charIndex--;
        typeTarget.textContent = current.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
        setTimeout(tick, 38);
      } else {
        const next = roles[roleIndex];
        charIndex++;
        typeTarget.textContent = next.slice(0, charIndex);
        if (charIndex >= next.length) { deleting = true; setTimeout(tick, 1500); }
        else setTimeout(tick, 65);
      }
    };
    setTimeout(tick, 2200);
  }

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:harisantharam99@gmail.com?subject=${subject}&body=${body}`;
    if (status) status.textContent = "Your email app should open with the message prepared.";
  });
});

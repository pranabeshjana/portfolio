document.addEventListener("DOMContentLoaded", () => {

  /* THEME TOGGLE */
  document.getElementById("theme-toggle").onclick = () => {
    document.body.classList.toggle("light");
  };

  /* EMAILJS */
  emailjs.init("CMYVVUWF-jv2P7dZw");

  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_1bq3hi4",
    "template_k356zlm",
      this
    ).then(() => {
      alert("Message sent successfully!");
      this.reset();
    }, () => {
      alert("Failed to send message");
    });
  });

  /* =========================
     AOS ANIMATION
  ========================= */
  AOS.init({
    duration: 900,
    once: true
  });

  /* =========================
     PROJECTS JSON LOAD
  ========================= */
  fetch("projects.json")
    .then(res => res.json())
    .then(projects => {
      const container = document.getElementById("projects-container");

      projects.forEach(p => {
        const card = document.createElement("div");
        card.className = "project";
        card.setAttribute("data-aos", "fade-up");

        card.innerHTML = `
          <img src="${p.logo}" class="project-logo" alt="${p.title}">
          <div>
            <h4>${p.title}</h4>
            <p>${p.description}</p>
            <span>${p.tech.join(" • ")}</span>
            <div class="project-links">
              <a href="${p.github}" target="_blank">GitHub</a>
              ${p.live !== "#" ? `<a href="${p.live}" target="_blank">Live</a>` : ""}
            </div>
          </div>
        `;

        container.appendChild(card);
      });

      AOS.refresh();
    })
    .catch(err => console.error("Projects load error:", err));

  /* =========================
     CLASSY MOBILE MENU
  ========================= */
  const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.getElementById("nav-menu");

  // Toggle menu
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("show");
  });

  // Close menu when clicking a link
  document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      navMenu.classList.remove("show");
    }
  });

});
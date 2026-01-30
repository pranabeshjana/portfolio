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

  /* AOS */
  AOS.init({
    duration: 900,
    once: true
  });

  /* PROJECTS JSON */
  fetch("projects.json")
    .then(res => res.json())
    .then(projects => {
      const container = document.getElementById("projects-container");

      projects.forEach(p => {
        const card = document.createElement("div");
        card.className = "project";
        card.setAttribute("data-aos", "fade-up");

        card.innerHTML = `
          <img src="${p.logo}" class="project-logo">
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
    });

  /* MOBILE MENU */
  const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.getElementById("nav-menu");

  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

});

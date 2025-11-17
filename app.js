/* === App.js - Plomberie Abel === */

/* === Animation d’apparition (fade-in) === */
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));

/* === Année automatique dans le footer === */
const yearElement = document.getElementById('y');
if (yearElement) yearElement.textContent = new Date().getFullYear();

/* === Galerie (slider) === */
const slider = document.querySelector(".slider");
const leftBtn = document.querySelector(".slide-btn.left");
const rightBtn = document.querySelector(".slide-btn.right");

if (slider && leftBtn && rightBtn) {
  const scrollStep = 350; // largeur du défilement
  leftBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -scrollStep, behavior: "smooth" });
  });
  rightBtn.addEventListener("click", () => {
    slider.scrollBy({ left: scrollStep, behavior: "smooth" });
  });
}

/* === Formulaire de contact - Plomberie Abel === */
/* Configuré pour EmailJS avec Outlook */

(function() {
  // Initialisation EmailJS avec ta clé publique
  emailjs.init("U_ju0B-s9Hs2nFPjl");
})();

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = {
      from_name: this.name.value,
      from_email: this.email.value,
      message: this.message.value,
      date: new Date().toLocaleString('fr-CA')
    };

    emailjs.send("service_kz7uv4x", "template_gxr3244", formData)
      .then(() => {
        document.getElementById("form-success").textContent =
          "✅ Votre message a bien été envoyé. Merci pour votre confiance !";
        contactForm.reset();
      })
      .catch((error) => {
        console.error("Erreur EmailJS:", error);
        document.getElementById("form-success").textContent =
          "❌ Erreur lors de l’envoi. Vérifiez la configuration EmailJS.";
      });
  });
}
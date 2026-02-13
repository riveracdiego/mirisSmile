/* ===============================
        HERO JAVASCRIPT
    Funciones ligeras y limpias
================================ */

/* Fade-in para el hero */
document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero-content");
    if (hero) {
      hero.classList.add("fade-in");
    }
  });
  
  /* Corrección automática del parallax en móviles */
  (function() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
  
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  
    if (isMobile) {
      // Desactivar parallax para mejorar performance
      hero.style.backgroundAttachment = "scroll";
    }
  })();
  
  /* Interacción con el menú móvil */
  const mobileMenu = document.querySelector(".mobile-menu");
  const navLinks = document.querySelector(".nav-links");
  
  if (mobileMenu && navLinks) {
    mobileMenu.addEventListener("click", () => {
      navLinks.classList.toggle("active");
  
      // Evitar que cubra el hero mal alineado
      document.body.classList.toggle("no-scroll");
    });
  }
  
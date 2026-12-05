// Remplace ce numéro par le numéro WhatsApp de l'institut (indicatif pays + numéro, sans + ni espaces)
const WHATSAPP_NUMBER = "2250700000000";

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const bookingForm = document.getElementById("whatsappBookingForm");

  // Menu mobile
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Génération du message WhatsApp prérempli à partir du formulaire
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const clientName = document.getElementById("clientName").value.trim();
      const serviceChoice = document.getElementById("serviceChoice").value.trim();
      const preferredDateTime = document
        .getElementById("preferredDateTime")
        .value.trim();

      if (!clientName || !serviceChoice || !preferredDateTime) {
        return;
      }

      const message =
        `Bonjour Éclat d'Ivoire Institut (Cocody), je souhaite demander un rendez-vous :\n` +
        `• Nom : ${clientName}\n` +
        `• Prestation : ${serviceChoice}\n` +
        `• Date / Heure souhaitées : ${preferredDateTime}`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});
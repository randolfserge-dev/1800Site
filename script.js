// Pega aquí tu URL terminada en /exec
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx15Z9pdpwY2NEQbL7Ofy96jreQjs5AlBGFNmSnZrbExV36LnWHx6kn_IPJGmMQKQcC/exec";
const CALENDAR_URL = "https://cal.com/jimena-jhulia-z8cnsx/30min?month=2026-12&date=2026-12-03";

document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Envío de formulario a Google Sheets
  const leadForm = document.getElementById("leadForm");
  const submitBtn = document.getElementById("submitBtn");
  const formFeedback = document.getElementById("formFeedback");

  if (leadForm) {
    leadForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      formFeedback.className = "form-feedback";
      formFeedback.textContent = "";

      const nombre = document.getElementById("nombre").value.trim();
      const whatsapp = document.getElementById("whatsapp").value.trim();

      if (!nombre || !whatsapp) {
        formFeedback.textContent = "Por favor, completa todos los campos obligatorios antes de enviar.";
        formFeedback.classList.add("error");
        return;
      }

      if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PEGA_AQUI")) {
        formFeedback.textContent = "Falta configurar la URL de Google Apps Script en script.js.";
        formFeedback.classList.add("error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "ENVIANDO Y REDIRIGIENDO...";

      const formData = new URLSearchParams();
      formData.append("nombre", nombre);
      formData.append("whatsapp", whatsapp);

      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: formData
        });

        formFeedback.textContent =
          "¡Listo! Te llevamos al calendario para agendar tu sesión.";
        formFeedback.classList.add("success");
        window.location.assign(CALENDAR_URL);
      } catch (error) {
        formFeedback.textContent =
          "Ocurrió un problema al enviar tus datos. Por favor, inténtalo nuevamente o escríbenos por WhatsApp.";
        formFeedback.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "ENVIAR Y AGENDAR";
      }
    });
  }
});
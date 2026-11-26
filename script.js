// Pega aquí la URL de tu implementación de Google Apps Script
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbysDouPp0o28XaR0ils37R-1wm9j7H3A2wCgIYDoFZ_Ng2bBrWvZNcYuYEnOEEo9SorYg/exec";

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
      const email = document.getElementById("email").value.trim();
      const whatsapp = document.getElementById("whatsapp").value.trim();
      const pais = document.getElementById("pais").value.trim();
      const tipoConsultoria = document.getElementById("tipo_consultoria").value;

      if (!nombre || !email || !whatsapp || !pais || !tipoConsultoria) {
        formFeedback.textContent = "Por favor, completa todos los campos obligatorios antes de enviar.";
        formFeedback.classList.add("error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formFeedback.textContent = "Por favor, ingresa un correo electrónico válido.";
        formFeedback.classList.add("error");
        return;
      }

      if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PEGA_AQUI")) {
        formFeedback.textContent = "Falta configurar la URL de Google Apps Script en script.js.";
        formFeedback.classList.add("error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "ENVIANDO INFORMACIÓN...";

      const payload = {
        nombre,
        email,
        whatsapp,
        pais,
        tipo_consultoria: tipoConsultoria
      };

      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        formFeedback.textContent =
          "¡Gracias! Hemos recibido tus datos correctamente. Muy pronto nos pondremos en contacto contigo.";
        formFeedback.classList.add("success");
        leadForm.reset();
      } catch (error) {
        formFeedback.textContent =
          "Ocurrió un problema al enviar tus datos. Por favor, inténtalo nuevamente o escríbenos por WhatsApp.";
        formFeedback.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "QUIERO RECIBIR INFORMACIÓN";
      }
    });
  }
});
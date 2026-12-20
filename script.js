// Crack en Casa · FUTKIDS
// Número y mensaje de WhatsApp en un solo lugar.
// Todos los botones con el atributo data-whatsapp abren este chat.
const NUMERO_WHATSAPP = "573183740481";
const MENSAJE = "¡Hola! Quiero más información.";

document.addEventListener("DOMContentLoaded", function () {
  const enlace = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(MENSAJE);
  document.querySelectorAll("[data-whatsapp]").forEach(function (boton) {
    boton.href = enlace;
    boton.target = "_blank";
    boton.rel = "noopener";
  });
});

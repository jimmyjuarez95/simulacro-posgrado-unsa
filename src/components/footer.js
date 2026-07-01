import { WHATSAPP_URL, WHATSAPP_DISPLAY } from './whatsappBanner.js';

export function renderFooter(container) {
  container.innerHTML = `
    <p class="app-footer__brand">UpScale AI</p>
    <p class="app-footer__contact">WhatsApp: <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">${WHATSAPP_DISPLAY}</a> | Arequipa – Perú</p>
    <p class="app-footer__cta">¿Quieres el examen completo de 60 preguntas? <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">¡Escríbenos!</a></p>
  `;
}

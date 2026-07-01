export const WHATSAPP_URL = 'https://wa.me/51951532467';
export const WHATSAPP_DISPLAY = '951 532 467';

export function renderWhatsappBanner() {
  const el = document.createElement('div');
  el.className = 'whatsapp-banner';
  el.innerHTML = `
    <p class="whatsapp-banner__title">¿Quieres el examen completo de 60 preguntas?</p>
    <p class="whatsapp-banner__desc">Obtén las 60 preguntas resueltas paso a paso de los exámenes UNSA 2025, 2024, 2023 y 2022.</p>
    <p class="whatsapp-banner__number">WhatsApp: <strong>${WHATSAPP_DISPLAY}</strong></p>
    <a class="btn-whatsapp" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">📱 Contactar por WhatsApp</a>
  `;
  return el;
}

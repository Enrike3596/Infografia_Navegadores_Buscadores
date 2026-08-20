const browserData = {
  chrome: { 
    title: 'Google Chrome', 
    icon: 'C', 
    tag: 'MÁS USADO', 
    share: '≈ 68.9% · mundial', 
    description: 'Velocidad, compatibilidad y sincronización con Google. Una opción familiar para quienes viven entre pestañas, contraseñas y dispositivos conectados.', 
    chips: ['rápido', 'extensiones', 'sincroniza'], 
    why: 'Funciona bien con casi cualquier sitio.',
    screenshot: {
      url: 'google.com',
      logo: 'Google',
      searchPlaceholder: 'Buscar en Google',
      buttons: ['Buscar con Google', 'Voy a tener suerte']
    }
  },
  firefox: { 
    title: 'Mozilla Firefox', 
    icon: 'F', 
    tag: 'PRIVACIDAD', 
    share: '≈ 2.3% · mundial', 
    description: 'Código abierto y centrado en dar más control sobre tus datos. Bloquea rastreadores y ofrece una comunidad independiente.', 
    chips: ['privado', 'abierto', 'flexible'], 
    why: 'Reduce el rastreo sin renunciar a extensiones.',
    screenshot: {
      url: 'mozilla.org',
      logo: 'Firefox',
      searchPlaceholder: 'Buscar en Firefox',
      buttons: ['Buscar con Firefox', 'EstoyFortuna']
    }
  },
  edge: { 
    title: 'Microsoft Edge', 
    icon: 'e', 
    tag: 'PRODUCTIVIDAD', 
    share: '≈ 5.3% · mundial', 
    description: 'Basado en Chromium, se integra con Windows y Microsoft 365. Incluye herramientas para leer, organizar y trabajar.', 
    chips: ['Windows', 'eficiente', 'PDF'], 
    why: 'Aprovecha el ecosistema Microsoft.',
    screenshot: {
      url: 'microsoft.com/edge',
      logo: 'Microsoft Edge',
      searchPlaceholder: 'Buscar con Bing',
      buttons: ['Buscar con Bing', 'Voy a tener suerte']
    }
  },
  safari: { 
    title: 'Safari', 
    icon: '◈', 
    tag: 'EFICIENCIA', 
    share: '≈ 16.2% · mundial', 
    description: 'El navegador de Apple: optimizado para sus dispositivos, con buen rendimiento energético y funciones de privacidad integradas.', 
    chips: ['Apple', 'batería', 'privacidad'], 
    why: 'Cuida la batería en el ecosistema Apple.',
    screenshot: {
      url: 'apple.com/safari',
      logo: 'Safari',
      searchPlaceholder: 'Buscar con Google',
      buttons: ['Buscar con Google', 'Voy a tener suerte']
    }
  },
  opera: { 
    title: 'Opera', 
    icon: 'O', 
    tag: 'PERSONALIZACIÓN', 
    share: '≈ 2.1% · mundial', 
    description: 'Una alternativa con barra lateral, espacios de trabajo y funciones integradas para adaptar la navegación a tu ritmo.', 
    chips: ['atajos', 'sidebar', 'VPN'], 
    why: 'Reúne herramientas útiles en un solo lugar.',
    screenshot: {
      url: 'opera.com',
      logo: 'Opera',
      searchPlaceholder: 'Buscar en Opera',
      buttons: ['Buscar con Google', 'Voy a tener suerte']
    }
  }
};

const tabs = document.querySelectorAll('.browser-tab');
const detail = { 
  icon: document.querySelector('#detail-icon'), 
  title: document.querySelector('#detail-title'), 
  tag: document.querySelector('#detail-tag'), 
  share: document.querySelector('#detail-share'), 
  description: document.querySelector('#detail-description'), 
  chips: document.querySelector('#detail-chips'), 
  why: document.querySelector('#detail-why'),
  screenshotUrl: document.querySelector('.screenshot-url'),
  screenshotLogo: document.querySelector('.screenshot-logo'),
  searchText: document.querySelector('#search-text'),
  screenshotButtons: document.querySelector('.screenshot-buttons')
};

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  const item = browserData[tab.dataset.browser];
  
  detail.icon.textContent = item.icon; 
  detail.title.textContent = item.title; 
  detail.tag.textContent = item.tag; 
  detail.share.textContent = item.share; 
  detail.description.textContent = item.description; 
  detail.why.textContent = item.why;
  detail.chips.innerHTML = item.chips.map(chip => `<span>${chip}</span>`).join('');
  
  detail.screenshotUrl.textContent = item.screenshot.url;
  detail.screenshotLogo.textContent = item.screenshot.logo;
  detail.searchText.textContent = item.screenshot.searchPlaceholder;
  detail.screenshotButtons.innerHTML = item.screenshot.buttons.map(btn => `<button>${btn}</button>`).join('');
}));

const queryInput = document.querySelector('#query-input');
const queryExplain = document.querySelector('#query-explain');
const queryPreview = document.querySelector('#query-preview');
const previewText = value => {
  const clean = value.replace(/[*]/g, '').replace(/\s+/g, ' ').trim();
  if (/\bOR\b/i.test(value)) return `Resultados sobre ${clean.replace(/\s+OR\s+/i, ' o ')}`;
  if (/\bNOT\b/i.test(value)) return `Resultados sobre ${clean.replace(/\s+NOT\s+/i, ' excepto ')}`;
  if (/\bAND\b/i.test(value)) return `Resultados sobre ${clean.replace(/\s+AND\s+/i, ' y ')}`;
  if (value.includes('*')) return `Variaciones encontradas para «${clean}»`;
  if (/site:/i.test(value)) return `Búsqueda restringida al dominio ${clean.replace(/site:/i, '')}`;
  if (/intitle:/i.test(value)) return `Buscando '${clean.replace(/intitle:/i, '')}' en títulos`;
  if (/filetype:/i.test(value)) return `Buscando archivos ${clean.replace(/filetype:/i, '')}`;
  if (/^".*"$/.test(value)) return `Buscando la frase exacta ${clean}`;
  if (/before:/i.test(value) || /after:/i.test(value)) return `Filtrando por fechas: ${clean}`;
  return `Resultados que incluyen ${clean}`;
};

document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => {
  queryInput.value = button.dataset.query; 
  queryExplain.textContent = button.dataset.explain; 
  queryPreview.textContent = previewText(button.dataset.query);
}));

queryInput.addEventListener('input', () => { 
  queryExplain.textContent = 'Escribe una consulta y observa cómo cambia la intención.'; 
  queryPreview.textContent = previewText(queryInput.value || 'tu consulta'); 
});

document.querySelector('#clear-query').addEventListener('click', () => { 
  queryInput.value = ''; 
  queryInput.focus(); 
  queryExplain.textContent = 'Campo listo para una nueva búsqueda.'; 
  queryPreview.textContent = 'Resultados que incluyen tu consulta'; 
});

document.querySelectorAll('.tool-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tool-tab, .tool-content').forEach(item => item.classList.remove('active'));
  tab.classList.add('active'); 
  document.querySelector(`#${tab.dataset.tool}-content`).classList.add('active');
}));

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});
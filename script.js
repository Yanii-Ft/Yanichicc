/* ==============================
   CONFIGURACIÓN DE LA TIENDA
================================= */

// Número de WhatsApp de Yanichic.py
const whatsappNumber = '595976533467';

// Carpetas de tus fotos en GitHub
const repo = 'https://github.com/Yanii-Ft/Yanichicc/blob/';
const v1 = repo + '8d0243e8b29c7a8c2708ea7c16145ac1cc38518e/';
const v2 = repo + '78072f71bbb139b9a8f84a2e3c7227d485737743/';
const raw1 = 'https://raw.githubusercontent.com/Yanii-Ft/Yanichicc/8d0243e8b29c7a8c2708ea7c16145ac1cc38518e/';

/* ==============================
   PRODUCTOS
   Precios sin puntos: 130000
================================= */

const products = [
  { name: 'Sandalia BEIRA RIO', price: 130000, sizes: '36', tag: 'CASUAL', image: raw1 + 'beirasand.jpeg' },
  { name: 'PAPETE MOLECA NEGRO', price: 140000, sizes: '37', tag: 'DESTACADO', image: v1 + 'moleblack.jpeg' },
  { name: 'PAPETE MOLECA NUDE', price: 140000, sizes: '37', tag: 'DESTACADO', image: v1 + 'molenud.jpeg' },
  { name: 'Sandalia Chic VIAMARTE', price: 150000, sizes: '38', tag: 'POPULAR', image: v1 + 'viamarte.jpeg' },
  { name: 'RASTRERA VIZZANO - BLANCO CON ANIMAL PRINT', price: 130000, sizes: '37', tag: 'NUEVO', image: v1 + 'vizaanimalprint.jpeg' },
  { name: 'RASTRERA VIZZANO - CACAO CON HEBILLA DORADA', price: 130000, sizes: '35, 39', tag: 'NUEVO', image: v1 + 'vizacacao.jpeg' },
  { name: 'RASTRERA VIZZANO - MARRON CON DORADO', price: 130000, sizes: '38, 40', tag: 'NUEVO', image: v2 + 'vizamardora.jpeg' },
  { name: 'RASTRERA VIZZANO - MOCCA', price: 130000, sizes: '37', tag: 'NUEVO', image: v2 + 'vizamocca.jpeg' },
  { name: 'TACO VIZZANO - BLANCO', price: 160000, sizes: '38', tag: 'SOFISTICADO', image: v2 + 'vizzatacoblanco.jpeg' },
  { name: 'TACO VIZZANO - NEGRO', price: 160000, sizes: '37', tag: 'FAVORITO', image: v2 + 'vizzataconegro.jpeg' },
  { name: 'TACO VIZZANO - NUDE', price: 160000, sizes: '39', tag: 'VERSÁTIL', image: v2 + 'vizzataconude.jpeg' },
];

/* ==============================
   AYUDAS
================================= */

function formatPrice(price) {
  return 'Gs. ' + price.toLocaleString('es-PY');
}

// Un link ".../blob/..." abre una página, no la foto:
// acá se convierte al link directo de la imagen.
function imageUrl(url) {
  return url
    .replace('https://github.com/', 'https://raw.githubusercontent.com/')
    .replace('/blob/', '/');
}

/* ==============================
   GENERAR CATÁLOGO
================================= */

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const whatsappLink = `https://wa.me/${whatsappNumber}?s=t`;

  grid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-image">
          <img src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy">
          <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-sizes">
            Talles disponibles: <strong>${product.sizes}</strong>
          </div>
          <a href="${whatsappLink}" target="_blank" rel="noopener noreferrer" class="product-button">
            <i class="fa-brands fa-whatsapp"></i>
            Pedir por WhatsApp
          </a>
        </div>
      </article>`
    )
    .join('');

  document.getElementById('product-count').textContent = `${products.length} modelos`;
}

/* ==============================
   MENÚ PARA CELULARES
================================= */

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

function setMenu(isOpen) {
  navLinks.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}"></i>`;
}

menuToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('active'));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

/* ==============================
   INICIO
================================= */

document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();

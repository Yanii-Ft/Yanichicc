/* ==============================
   CONFIGURACIÓN DE LA TIENDA
================================= */

// Número de WhatsApp de Yanichic.py
const whatsappNumber = '595976534467';

// Productos de ejemplo
const products = [
  {
    name: 'Sandalia Elegance',
    price: 180000,
    sizes: '35, 36, 37, 38, 39',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600',
    tag: 'DESTACADO',
  },

  {
    name: 'Sandalia Nude',
    price: 165000,
    sizes: '35, 36, 37, 38',
    image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600',
    tag: 'NUEVO',
  },

  {
    name: 'Tacones Clásicos',
    price: 195000,
    sizes: '36, 37, 38, 39',
    image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600',
    tag: 'DESTACADO',
  },

  {
    name: 'Sandalia Chic',
    price: 175000,
    sizes: '35, 36, 37, 38, 39',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600',
    tag: 'POPULAR',
  },

  {
    name: 'Sandalia Minimal',
    price: 160000,
    sizes: '35, 36, 37, 38',
    image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600',
    tag: 'NUEVO',
  },

  {
    name: 'Tacón Dorado',
    price: 210000,
    sizes: '36, 37, 38, 39',
    image: 'https://images.unsplash.com/photo-1535043934128-cf0b28d3e77f?w=600',
    tag: 'EXCLUSIVO',
  },
];

/* ==============================
   FORMATEAR PRECIOS
================================= */

function formatPrice(price) {
  return 'Gs. ' + price.toLocaleString('es-PY');
}

/* ==============================
   GENERAR CATÁLOGO
================================= */

const productsGrid = document.getElementById('products-grid');

function renderProducts() {
  productsGrid.innerHTML = '';

  products.forEach((product) => {
    const message = `Hola Yanichic.py! Me interesa el modelo ${product.name}`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    const card = document.createElement('article');

    card.className = 'product-card';

    card.innerHTML = `

      <div class="product-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-tag">
          ${product.tag}
        </span>

      </div>

      <div class="product-info">

        <h3>${product.name}</h3>

        <div class="product-price">
          ${formatPrice(product.price)}
        </div>

        <div class="product-sizes">
          Talles disponibles:
          <strong>${product.sizes}</strong>
        </div>

        <a
          href="${whatsappLink}"
          target="_blank"
          rel="noopener noreferrer"
          class="product-button"
        >

          <i class="fa-brands fa-whatsapp"></i>

          Pedir por WhatsApp

        </a>

      </div>

    `;

    productsGrid.appendChild(card);
  });

  document.getElementById(
    'product-count'
  ).textContent = `${products.length} modelos`;
}

/* ==============================
   MENÚ PARA CELULARES
================================= */

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');

  menuToggle.setAttribute('aria-expanded', isOpen);

  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Cerrar menú al seleccionar una sección

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');

    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

/* ==============================
   AÑO AUTOMÁTICO
================================= */

document.getElementById('year').textContent = new Date().getFullYear();

/* ==============================
   INICIALIZAR TIENDA
================================= */

renderProducts();

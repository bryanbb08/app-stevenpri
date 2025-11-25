// CATEGORÍAS SOLICITADAS
const categorias = [
  "PERFUME DE HOMBRE BOYAGE NAUTICA",
  "PERFUMES DE HOMBRE BVLGARI",
  "PERFUMES DE HOMBRE",
  "PERFUMES DE HOMBRE DIÉSEL CAROLINA HERRERA",
  "PERFUMES DE HOMBRE EMPORIO ARMANI",
  "PERFUMES DE HOMBRE PACO RABANNE",
  "PERFUMES DE HOMBRE PARÍS HILTON",
  "PERFUMES DE HOMBRE TOM FORD",
  "PERFUMES DE HOMBRE VÍCTOR & ROLF",
  "PERFUMES DE HOMBRE ÁRABES",
  "PERFUMES DE HOMBRES BACCARAT EXTRAIT",
  "PERFUMES DE HOMBRES CALVIN KLEIN",
  "PERFUMES DE HOMBRES CREED",
  "PERFUMES DE HOMBRE CRISTIAN DIOR",
  "PERFUMES DE HOMBRE DOLCE&GABBANA",
  "PERFUMES DE HOMBRES GIORGIO ARMANI",
  "PERFUMES DE HOMBRE HUGO BOSS",
  "PERFUMES DE HOMBRE JEAN PAUL GULTIER",
  "PERFUMES DE HOMBRES KILIAN ANGELS",
  "PERFUMES DE HOMBRE LACOSTE",
  "PERFUMES DE HOMBRES MONTBLANC",
  "PERFUMES DE HOMBRE POLO",
  "PERFUMES DE HOMBRE VALENTINO",
  "PERFUMES DE HOMBRE VERSACE"
];

// Generar productos de ejemplo (reemplaza con tu DB)
function crearProductosDemo() {
  let productos = [];
  for (let i = 1; i <= 100; i++) {
    productos.push({
      nombre: "Perfume #" + i,
      precio: "$" + (20 + i),
      imagen: "https://via.placeholder.com/200x200?text=Perfume+" + i
    });
  }
  return productos;
}

const productosGenerados = crearProductosDemo();

// Genera HTML dinámico
function crearCarrusel(nombreCategoria) {
  return `
    <section class="category">
      <h2>${nombreCategoria}</h2>
      <div class="carousel-container">
        <button class="carousel-btn left">❮</button>
        <div class="carousel">
          ${productosGenerados.map(p => `
            <div class="product">
              <img src="${p.imagen}">
              <h3>${p.nombre}</h3>
              <p>${p.precio}</p>
            </div>
          `).join('')}
        </div>
        <button class="carousel-btn right">❯</button>
      </div>
    </section>
  `;
}

// Renderizar todo
document.getElementById("app").innerHTML =
  categorias.map(cat => crearCarrusel(cat)).join("");

// Función para botones del carrusel
document.querySelectorAll(".carousel-container").forEach(container => {
  const carousel = container.querySelector(".carousel");
  const btnLeft = container.querySelector(".left");
  const btnRight = container.querySelector(".right");

  btnLeft.addEventListener("click", () => {
    carousel.scrollBy({ left: -300, behavior: "smooth" });
  });

  btnRight.addEventListener("click", () => {
    carousel.scrollBy({ left: 300, behavior: "smooth" });
  });
});

// MENU CORTINA (solo móvil/tablet)
const hamburger = document.getElementById("hamburger");
const curtainMenu = document.getElementById("curtainMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  curtainMenu.classList.toggle("open");
});

// Cerrar menú al seleccionar una opción
document.querySelectorAll(".curtain-menu a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    curtainMenu.classList.remove("open");
  });
});
// BOTÓN DE RETROCESO EN MENÚ CORTINA
const btnBack = document.getElementById("btnBack");

btnBack.addEventListener("click", () => {
  hamburger.classList.remove("active");
  curtainMenu.classList.remove("open");
});




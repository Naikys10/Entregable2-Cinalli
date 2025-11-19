console.log("📦 Sistema iniciado: cargando productos...");

// -----------------------------
// ARRAY DE PRODUCTOS
// -----------------------------
const productos = [
  {
    id: 1,
    nombre: "Gorra DUKI NEW ERA",
    precio: 12000,
    imagen: "./img/duketo.jpg",
  },
  {
    id: 2,
    nombre: "Musculosa Total 90",
    precio: 18000,
    imagen: "./img/total90.webp",
  },
  {
    id: 3,
    nombre: "Buzo FC Barcelona",
    precio: 35000,
    imagen: "./img/barcelona.webp",
  },
  {
    id: 4,
    nombre: "Conjunto Deportivo Premium",
    precio: 42000,
    imagen: "./img/conjuntonike.jpg",
  },
  {
    id: 5,
    nombre: "Remera Polo Sport",
    precio: 30000,
    imagen: "./img/polosport.jpg",
  },
];

console.log("✅ Productos cargados:", productos);

// CARRITO DESDE STORAGE

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
console.log("🛒 Carrito recuperado desde storage:", carrito);

// DOM

const contenedorProductos = document.getElementById("contenedorProductos");
const carritoDiv = document.getElementById("carrito");
const total = document.getElementById("total");
const btnVaciar = document.getElementById("vaciarCarrito");
const btnVerCarrito = document.getElementById("btnVerCarrito");
const btnFinalizar = document.getElementById("finalizarCompra");
const seccionCarrito = document.getElementById("seccionCarrito");

function mostrarProductos(array) {
  console.log("📄 Renderizando productos...");
  contenedorProductos.innerHTML = "";

  for (const producto of array) {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${producto.imagen}">
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <button id="btn${producto.id}">Agregar al carrito</button>
    `;

    contenedorProductos.appendChild(card);

    const boton = document.getElementById(`btn${producto.id}`);
    boton.addEventListener("click", () => agregarAlCarrito(producto));
  }
}

mostrarProductos(productos);

// AGREGAR AL CARRITO

function agregarAlCarrito(producto) {
  console.log(
    `➕ Agregado al carrito: ${producto.nombre} - $${producto.precio}`
  );
  alert("Producto agregado al carrito");

  carrito.push(producto);
  actualizarStorage();
  mostrarCarrito();
}

// MOSTRAR CARRITO

function mostrarCarrito() {
  console.log("🔄 Actualizando carrito...");

  carritoDiv.innerHTML = "";

  for (const item of carrito) {
    console.log(`📌 En carrito: ${item.nombre} - $${item.precio}`);
    const p = document.createElement("p");
    p.textContent = `${item.nombre} - $${item.precio}`;
    carritoDiv.appendChild(p);
  }

  const suma = carrito.reduce((acc, p) => acc + p.precio, 0);
  total.textContent = `Total: $${suma}`;
  console.log("💰 Total actualizado:", suma);
}

// STORAGE

function actualizarStorage() {
  console.log("💾 Guardando carrito en localStorage...");
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// BOTÓN VACIAR CARRITO

btnVaciar.onclick = function () {
  console.log("🗑 Vaciando carrito...");
  carrito = [];
  actualizarStorage();
  mostrarCarrito();
};

// BOTÓN FINALIZAR COMPRA

btnFinalizar.onclick = function () {
  console.log("🎉 Compra finalizada. Carrito vacío.");
  alert("¡Gracias por tu compra!");
  carrito = [];
  actualizarStorage();
  mostrarCarrito();
};

// MOSTRAR / OCULTAR CARRITO

btnVerCarrito.onclick = function () {
  console.log("👁 Cambiando visibilidad del carrito");

  if (seccionCarrito.style.display === "none") {
    console.log("➡ Mostrando carrito");
    seccionCarrito.style.display = "block";
  } else {
    console.log("⬅ Ocultando carrito");
    seccionCarrito.style.display = "none";
  }
};

// MOSTRAR CARRITO AL ENTRAR SI YA HABÍA COSAS
mostrarCarrito();
console.log("🚀 Sistema completamente cargado");

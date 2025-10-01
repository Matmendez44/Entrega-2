// Productos iniciales
const productos = [
  { id: 1, nombre: "Mouse", precio: 5000 },
  { id: 2, nombre: "Teclado", precio: 8000 },
  { id: 3, nombre: "Monitor", precio: 55000 }
];

// Recuperar carrito de localStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Elementos del DOM
const listaProductos = document.getElementById("lista-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const btnVaciar = document.getElementById("vaciarCarrito");

// Renderizar productos en pantalla
function renderProductos() {
  listaProductos.innerHTML = "";
  productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar</button>
    `;
    listaProductos.appendChild(div);
  });
}

// Renderizar carrito
function renderCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;
  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nombre} - $${item.precio} 
      <button onclick="eliminarDelCarrito(${index})">❌</button>
    `;
    listaCarrito.appendChild(li);
    total += item.precio;
  });
  totalCarrito.textContent = `Total: $${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Agregar producto
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  renderCarrito();
}

// Eliminar producto por índice
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

// Vaciar carrito
btnVaciar.addEventListener("click", () => {
  carrito = [];
  renderCarrito();
});

// Inicializar
renderProductos();
renderCarrito();
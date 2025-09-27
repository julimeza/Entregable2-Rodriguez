// ====== Variables y elementos del DOM ======
const form = document.getElementById("formProducto");
const lista = document.getElementById("listaCarrito");
const totalDOM = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


function Producto(nombre, precio) {
  this.nombre = nombre;
  this.precio = parseFloat(precio);
}

function renderCarrito() {
  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((prod, index) => {
    total += prod.precio;

    const li = document.createElement("li");
    li.innerHTML = `
      ${prod.nombre} - $${prod.precio.toFixed(2)}
      <button onclick="eliminar(${index})">❌</button>
    `;
    lista.appendChild(li);
  });

  totalDOM.textContent = `Total: $${total.toFixed(2)}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const precio = document.getElementById("precio").value;

  if (nombre && precio > 0) {
    const nuevoProd = new Producto(nombre, precio);
    carrito.push(nuevoProd);
    renderCarrito();
    form.reset();
  }
});

function eliminar(index) {
  carrito.splice(index, 1);
  renderCarrito();
}


btnVaciar.addEventListener("click", () => {
  carrito = [];
  renderCarrito();
});


renderCarrito();

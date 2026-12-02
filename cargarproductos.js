
// cargarproductos.js

import { db } from "./firebase-config.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// FORMATO DE PRECIO
function formatoPrecio(valor) {
    return Number(valor).toLocaleString("es-AR");
}

// ACTUALIZAR CONTADOR DEL CARRITO
function actualizarContadorCarrito() {
    const contador = document.getElementById("contadorcarrito");

    if (!contador) return;

    const carrito = JSON.parse(
        localStorage.getItem("carrito") || "[]"
    );

    const cantidadTotal = carrito.reduce(
        (total, producto) =>
            total + Number(producto.cantidad || 0),
        0
    );

    contador.textContent = cantidadTotal;
    contador.style.display = cantidadTotal > 0 ? "block" : "none";

    localStorage.setItem("contadorcarrito", cantidadTotal);
}

// OBTENER PRODUCTOS DESDE FIREBASE
async function obtenerProductos() {
    try {
        const consulta = await getDocs(collection(db, "productos"));

        return consulta.docs.map(documento => ({
            ...documento.data(),
            id: documento.id
        }));

    } catch (error) {
        console.error("Error al obtener productos:", error);
        return [];
    }
}

// MOSTRAR PRODUCTOS
async function cargar() {
    const contenedor = document.getElementById("boxproductos");

    if (!contenedor) return;

    contenedor.innerHTML = "<p>Cargando productos...</p>";

    const productos = await obtenerProductos();

    contenedor.innerHTML = "";

    if (productos.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }

    productos.forEach(producto => {
        const tarjeta = document.createElement("div");

        tarjeta.classList.add("boxproducto");

        tarjeta.innerHTML = `
            <h2 id="nombre">${producto.nombre}</h2>

            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
                width="200"
            >

            <p id="detalle">${producto.descripcion || ""}</p>

            <h3 id="precio">
                $ ${formatoPrecio(producto.precio)}
            </h3>

            <p id="stock">Stock: ${producto.stock}</p>

            <button type="button" class="btndetalle">
                Ver detalle
            </button>
        `;

        tarjeta.querySelector(".btndetalle")
            .addEventListener("click", function() {
                verdetalle(producto);
            });

        contenedor.appendChild(tarjeta);
    });
}

// IR AL DETALLE
function verdetalle(producto) {
    localStorage.setItem(
        "producto",
        JSON.stringify(producto)
    );

    window.location.href = "detalle.html";
}

// INICIAR
actualizarContadorCarrito();
cargar();

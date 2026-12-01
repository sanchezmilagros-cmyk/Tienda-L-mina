
const productosLocal = [
    {
        id: 1,
        nombre: "Remera Oversize",
        imagen: "img/remera2.jpg",
        descripcion: "Remera de algodón premium corte oversize unisex.",
        precio: 18999,
        stock: 25
    },
    {
        id: 2,
        nombre: "Jean Straight Azul Mujer",
        imagen: "img/jean.jpg",
        descripcion: "Jean de corte recto clásico con calce cómodo y estilo versátil.",
        precio: 45999,
        stock: 14
    },
    {
        id: 3,
        nombre: "Buzo Hoodie Rojo",
        imagen: "img/buzo rojo.jpg",
        descripcion: "Buzo canguro con capucha y frisa interna.",
        precio: 38999,
        stock: 18
    },
    {
        id: 4,
        nombre: "Jean Baggy",
        imagen: "img/baggy.jpg",
        descripcion: "Jean holgado estilo baggy con calce amplio y look urbano relajado.",
        precio: 64999,
        stock: 9
    },
    {
        id: 5,
        nombre: "Campera Cuero",
        imagen: "img/campera de cuero us.jpg",
        descripcion: "Campera de cuero estilo urban con diseño moderno, calce cómodo y look callejero.",
        precio: 52999,
        stock: 11
    },
    {
        id: 6,
        nombre: "Jogger Gris Deportivo",
        imagen: "img/jogger.jpg",
        descripcion: "Pantalón jogger cómodo ideal para uso diario.",
        precio: 29999,
        stock: 20
    },
    {
        id: 7,
        nombre: "Remera Estilo Urbano",
        imagen: "img/remera Urban Style.jpg",
        descripcion: "Remera estilo urban con diseño moderno, calce cómodo y look callejero.",
        precio: 41999,
        stock: 13
    },
    {
        id: 8,
        nombre: "Campera Cuero Cropped",
        imagen: "img/campera cropped.jpg",
        descripcion: "Campera de cuero estilo cropped con diseño moderno, calce cómodo y look callejero.",
        precio: 24999,
        stock: 30
    },
    {
        id: 9,
        nombre: "Hoodie Cuello Alto",
        imagen: "img/hoodie cuello alto.jpg",
        descripcion: "Buzo con cuello alto.",
        precio: 75999,
        stock: 7
    }
];

function formatoPrecio(valor) {
    return Number(valor).toLocaleString("es-AR");
}

async function obtenerProductos() {
    try {
        if (window.db) {
            const snapshot = await db.collection("productos").get();

            if (!snapshot.empty) {
                return snapshot.docs.map(doc => {
                    return {
                        ...doc.data(),
                        id: Number(doc.data().id ?? doc.id)
                    };
                });
            }
        }
    } catch (error) {
        console.error("Error al leer Firebase:", error);
    }

    return productosLocal;
}

function actualizarContadorCarrito() {
    const contador = document.getElementById("contadorcarrito");

    if (!contador) return;

    const carrito = JSON.parse(
        localStorage.getItem("carrito") || "[]"
    );

    const cantidadTotal = carrito.reduce(
        (total, producto) => total + Number(producto.cantidad || 0),
        0
    );

    contador.textContent = cantidadTotal;
    contador.style.display = cantidadTotal > 0 ? "block" : "none";

    localStorage.setItem("contadorcarrito", cantidadTotal);
}

async function cargar() {
    const contenedor = document.getElementById("boxproductos");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    const productos = await obtenerProductos();

    productos.forEach(producto => {
        const tarjeta = document.createElement("div");

        tarjeta.id = "boxproducto";

        tarjeta.innerHTML = `
            <h2 id="nombre">${producto.nombre}</h2>

            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 width="200">

            <p id="detalle">${producto.descripcion}</p>

            <h3 id="precio">
                $ ${formatoPrecio(producto.precio)}
            </h3>

            <p id="stock">Stock: ${producto.stock}</p>

            <button id="btndetalle" type="button">
                Ver detalle
            </button>
        `;

        tarjeta.querySelector("button").addEventListener("click", function() {
            verdetalle(producto, productos);
        });

        contenedor.appendChild(tarjeta);
    });
}

function verdetalle(producto, productos) {
    localStorage.setItem(
        "producto",
        JSON.stringify(producto)
    );

    window.location.href = "detalle.html";
}

actualizarContadorCarrito();
cargar();

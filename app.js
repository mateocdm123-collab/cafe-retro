
// ELEMENTOS DEL HTML

const botones = document.querySelectorAll(".boton-agregar");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const botonVaciar = document.getElementById("vaciar-carrito");

// CARRITO

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// AGREGAR PRODUCTOS

botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        let nombre = boton.dataset.nombre;
let precio = Number(boton.dataset.precio);

// Comprobamos si el producto tiene un selector de sabores
const selector = boton.parentElement.querySelector(".selector-sabor");

if (selector) {

    const opcionSeleccionada = selector.options[selector.selectedIndex];

    nombre = opcionSeleccionada.value;
    precio = Number(opcionSeleccionada.dataset.precio);

}

        // Buscamos si el producto ya existe
        const productoExistente = carrito.find(function(producto) {
            return producto.nombre === nombre;
        });

        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });

        }

                actualizarCarrito();

        // MICROINTERACCIÓN DEL BOTÓN
        const textoOriginal = boton.textContent;

        boton.textContent = "¡Agregado! ✓";
        boton.classList.add("agregado");

        // Animación de confirmación en la tarjeta
        const tarjeta = boton.closest(".producto");
        tarjeta.classList.add("producto-agregado");

        setTimeout(function() {
            boton.textContent = textoOriginal;
            boton.classList.remove("agregado");
            tarjeta.classList.remove("producto-agregado");
        }, 1000);

    });

});


// ACTUALIZAR CARRITO

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach(function(producto) {

        const elemento = document.createElement("li");
        
        const subtotal = producto.precio * producto.cantidad;

        elemento.textContent =
            producto.nombre + " x" + producto.cantidad + " - $" + subtotal;

        // BOTON PARA ELIMINAR UNA UNIDAD

        const botonEliminar = document.createElement("button");
        botonEliminar.classList.add("boton-eliminar");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", function() {

            const productoEnCarrito = carrito.find(function(item) {
                return item.nombre === producto.nombre;
            });

            if (productoEnCarrito.cantidad > 1) {

                productoEnCarrito.cantidad--;

            } else {

                carrito = carrito.filter(function(item) {
                    return item.nombre !== producto.nombre;
                });

            }

            actualizarCarrito();

        });

        elemento.appendChild(botonEliminar);

        listaCarrito.appendChild(elemento);

        total += subtotal;

    });

    // MENSAJE SI EL CARRITO ESTA VACIO

    if (carrito.length === 0) {

        listaCarrito.innerHTML =
            '<li class="carrito-vacio">Todavía no agregaste productos.</li>';

    }

    // ACTUALIZAR TOTAL

    totalElemento.textContent = total.toLocaleString("es-AR");

    // GUARDAR EN LOCALSTORAGE

    localStorage.setItem("carrito", JSON.stringify(carrito));

}

// VACIAR TODO EL CARRITO

botonVaciar.addEventListener("click", function() {

    carrito = [];

    actualizarCarrito();

});

// MOSTRAR CARRITO AL INICIAR

actualizarCarrito();

// INTERACCIÓN NAVIDEÑA DE TOM

const botonNavidad = document.getElementById("boton-navidad");
const saludoTom = document.getElementById("saludo-tom");
const portada = document.querySelector(".portada");
const imagenTom = document.querySelector(".mascota img");

botonNavidad.addEventListener("click", function() {

   document.body.classList.toggle("navidad");
   portada.classList.toggle("navidad");

    if (portada.classList.contains("navidad")) {
        saludoTom.textContent =
            "¡Jo, jo, jo! ¡Que no falte el cafecito esta Navidad!";

        botonNavidad.textContent = "Volver al modo normal ☕";
        imagenTom.src = "assets/imagens/tom-navidad.png";

    } else {
        imagenTom.src = "assets/imagens/tom.webp";
        saludoTom.textContent = "¡Hola! ¿Un cafecito?";

        botonNavidad.textContent = "¡Activar espíritu navideño! 🎄";
        
    }

});

// BOTÓN VOLVER ARRIBA

const botonVolverArriba = document.getElementById("volver-arriba");

// Mostrar u ocultar el botón al desplazarnos
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        botonVolverArriba.classList.add("visible");
    } else {
        botonVolverArriba.classList.remove("visible");
    }

});

// Volver al inicio al hacer clic
botonVolverArriba.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FRASES INTERACTIVAS DE TOM

const imagenTomInteractiva = document.getElementById("imagen-tom");
const saludoTomInteractivo = document.getElementById("saludo-tom");

const frasesTom = [
    "¡Qué bueno verte por acá! ☕",
    "¿Ya elegiste algo rico?",
    "Un cafecito siempre viene bien. 💛",
    "¡Espero que disfrutes tu visita!",
    "Este lugar tiene aroma a buenos momentos."
];

let ultimaFrase = -1;

imagenTomInteractiva.addEventListener("click", function() {

    let nuevaFrase;

    do {
        nuevaFrase = Math.floor(Math.random() * frasesTom.length);
    } while (nuevaFrase === ultimaFrase);

    ultimaFrase = nuevaFrase;

    saludoTomInteractivo.textContent = frasesTom[nuevaFrase];

});
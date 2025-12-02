// Datos de productos

const productos = [
    { id: 1, nombre: "Fresa", precio: 25,imagen: "IMG/Fresa.jpg", color: "#ff0000ff" },
    { id: 2, nombre: "Mango", precio: 22, imagen: "", color: "#ffd93d" },
    { id: 3, nombre: "Coco", precio: 20, imagen: "", color: "#f6f6f6" },
    { id: 4, nombre: "Limón", precio: 15, imagen: "", color: "#fff200" },
    { id: 5, nombre: "Chocolate", precio: 30, imagen: "", color: "#8b4513" },
    { id: 6, nombre: "Vainilla", precio: 15, imagen: "", color: "#f3e5ab" },
    { id: 7, nombre: "Nuez", precio: 20, imagen: "IMG/Nuez.jpg", color: "#a0522d" },
    { id: 8, nombre: "Frambuesa", precio: 32, imagen: "", color: "#e30b5d" }
];

// Estado de la aplicación
let carrito = [];
let paginaActual = 'menu';

// Elementos DOM
const paginas = {
    menu: document.getElementById('pagina-menu'),
    cliente: document.getElementById('pagina-cliente'),
    carrito: document.getElementById('pagina-carrito')
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    inicializarNavegacion();
    cargarProductos();
    actualizarCarrito();
    
    // Evento para el botón de comprar
    document.getElementById('btn-comprar').addEventListener('click', realizarCompra);
});

// Navegación entre páginas
function inicializarNavegacion() {
    document.getElementById('btn-menu').addEventListener('click', (e) => {
        e.preventDefault();
        cambiarPagina('menu');
    });
    
    document.getElementById('btn-cliente').addEventListener('click', (e) => {
        e.preventDefault();
        cambiarPagina('cliente');
    });
    
    document.getElementById('btn-carrito').addEventListener('click', (e) => {
        e.preventDefault();
        cambiarPagina('carrito');
    });
}

function cambiarPagina(pagina) {
    // Ocultar todas las páginas
    Object.values(paginas).forEach(pag => {
        pag.classList.remove('activa');
    });
    
    // Mostrar la página seleccionada
    paginas[pagina].classList.add('activa');
    paginaActual = pagina;
    
    // Si vamos a la página del carrito, actualizarla
    if (pagina === 'carrito') {
        actualizarCarrito();
    }
}

// Cargar productos en la página
function cargarProductos() {
    const productosLista = document.getElementById('productos-lista');
    productosLista.innerHTML = '';
    
    productos.forEach(producto => {
        const productoElemento = document.createElement('div');
        productoElemento.className = 'producto-card';
        productoElemento.innerHTML = `
            <div class="producto-imagen-contenedor" style="background-color: ${producto.color}AA;">
                <img src="${producto.imagen}" alt="Paleta de ${producto.nombre}" class="producto-imagen-display">
            </div>
            <div class="producto-info">
                <h4>${producto.nombre}</h4>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="btn-agregar" data-id="${producto.id}">Agregar al Carrito</button>
            </div>
        `;
        
        productosLista.appendChild(productoElemento);
    });
    
    // Agregar event listeners a los botones
    document.querySelectorAll('.btn-agregar').forEach(boton => {
        boton.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            agregarAlCarrito(id, this);
        });
    });
}

// Funciones del carrito con animaciones
function agregarAlCarrito(idProducto, boton) {
    const producto = productos.find(p => p.id === idProducto);
    
    if (producto) {
        // Verificar si el producto ya está en el carrito
        const itemExistente = carrito.find(item => item.id === idProducto);
        
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: 1,
                color: producto.color
            });
        }
        
        // Animación del botón
        boton.classList.add('animacion-agregar');
        setTimeout(() => {
            boton.classList.remove('animacion-agregar');
        }, 400);
        
        // Animación flotante al carrito
        crearAnimacionFlotante(boton, producto);
        
        // Animación del icono del carrito
        const carritoIcon = document.querySelector('.carrito-icon');
        carritoIcon.classList.add('carrito-animado');
        setTimeout(() => {
            carritoIcon.classList.remove('carrito-animado');
        }, 600);
        
        actualizarCarrito();
    }
}

function crearAnimacionFlotante(boton, producto) {
    const floatingItem = document.getElementById('floating-item');
    const botonRect = boton.getBoundingClientRect();
    const carritoRect = document.getElementById('btn-carrito').getBoundingClientRect();
    
    // Configurar el elemento flotante
    floatingItem.style.background = producto.color;
    floatingItem.textContent = '+1';
    floatingItem.style.left = (botonRect.left + botonRect.width / 2 - 15) + 'px';
    floatingItem.style.top = (botonRect.top + botonRect.height / 2 - 15) + 'px';
    floatingItem.style.opacity = '1';
    
    // Calcular trayectoria
    const startX = botonRect.left + botonRect.width / 2;
    const startY = botonRect.top + botonRect.height / 2;
    const endX = carritoRect.left + carritoRect.width / 2;
    const endY = carritoRect.top + carritoRect.height / 2;
    
    // Aplicar animación
    floatingItem.style.setProperty('--x', (endX - startX) / 2 + 'px');
    floatingItem.style.setProperty('--y', (endY - startY) / 2 + 'px');
    floatingItem.style.setProperty('--endX', (endX - startX) + 'px');
    floatingItem.style.setProperty('--endY', (endY - startY) + 'px');
    
    floatingItem.style.animation = 'flotarAlCarrito 0.8s ease forwards';
    
    // Resetear después de la animación
    setTimeout(() => {
        floatingItem.style.animation = '';
        floatingItem.style.opacity = '0';
        floatingItem.textContent = '';
    }, 800);
}

function eliminarDelCarrito(idProducto, elemento) {
    // Animación de eliminación
    elemento.classList.add('eliminando');
    
    setTimeout(() => {
        carrito = carrito.filter(item => item.id !== idProducto);
        actualizarCarrito();
    }, 500);
}

function actualizarCantidad(idProducto, cambio, elemento) {
    const item = carrito.find(item => item.id === idProducto);
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(idProducto, elemento.closest('.carrito-item'));
        } else {
            // Animación de actualización
            const cantidadElemento = elemento.parentElement.querySelector('.cantidad-numero');
            cantidadElemento.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cantidadElemento.style.transform = 'scale(1)';
            }, 200);
            
            actualizarCarrito();
        }
    }
}

function actualizarCarrito() {
    // Actualizar contador en el nav - ¡ESTA ES LA PARTE IMPORTANTE!
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    const cartCountElement = document.getElementById('cart-count');
    
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        
        // Animación del contador
        cartCountElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Actualizar página del carrito si está activa
    if (paginaActual === 'carrito') {
        const carritoItems = document.getElementById('carrito-items');
        const carritoTotal = document.getElementById('carrito-total');
        
        if (carritoItems) {
            carritoItems.innerHTML = '';
            
            if (carrito.length === 0) {
                carritoItems.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
                if (carritoTotal) carritoTotal.textContent = '0';
            } else {
                let total = 0;
                
                carrito.forEach(item => {
                    const subtotal = item.precio * item.cantidad;
                    total += subtotal;
                    
                    const itemElemento = document.createElement('div');
                    itemElemento.className = 'carrito-item';
                    itemElemento.innerHTML = `
<div class="carrito-item-info">
                            <div style="width: 20px; height: 20px; border-radius: 50%; background: ${item.color};"></div>
                            <span>${item.nombre}</span>
                            <div class="carrito-item-cantidad">
                                <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, -1, this)">-</button>
                                <span class="cantidad-numero">${item.cantidad}</span>
                                <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, 1, this)">+</button>
                            </div>
                            <span class="carrito-item-precio">$${subtotal}</span>
                        </div>
                        <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id}, this)">Eliminar</button>
                    `;
                    
                    carritoItems.appendChild(itemElemento);
                });
                
                if (carritoTotal) carritoTotal.textContent = total;
            }
        }
    }
}

function crearConfeti() {
    const colors = ['#ff6b6b', '#ffa8a8', '#2ed573', '#ffd93d', '#6c5ce7', '#a29bfe'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '999';
    
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confeti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confettiContainer.appendChild(confetti);
    }
    
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 3000);
}

function realizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    // Animación al comprar
    const btnComprar = document.getElementById('btn-comprar');
    btnComprar.classList.add('animacion-comprar');
    
    setTimeout(() => {
        btnComprar.classList.remove('animacion-comprar');
        
        // Crear efecto de confeti
        crearConfeti();
        
        // Simular proceso de compra
        const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        
        setTimeout(() => {
            alert(`¡Gracias por tu compra!\nTotal: $${total}\nTu pedido está en proceso`);
            
            // Limpiar carrito
            carrito = [];
            actualizarCarrito();
            
            // Redirigir al menú
            cambiarPagina('menu');
        }, 1000);
    }, 600);
}

// Hacer funciones globales para los event listeners
window.actualizarCantidad = actualizarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;

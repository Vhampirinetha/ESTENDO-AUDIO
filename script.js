/**
 * ==========================================================================
 * ESTENDO AUDIO - LÓGICA PRINCIPAL (script.js)
 * JavaScript Vainilla modular: Catálogo de 20 productos, filtros, buscador,
 * modal, carrito mejorado, WhatsApp checkout e IntersectionObserver.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. BASE DE DATOS LOCAL: LOS 20 AUDÍFONOS (RUTAS CORREGIDAS A imagenes/)
// --------------------------------------------------------------------------
const audifonos = [
    {
        id: 1,
        nombre: "JBL Tour Pro 2",
        marca: "JBL",
        categoria: "In-Ear",
        precio: 1149000,
        imagen: "imagenes/jbl-tour-pro-2.png",
        descripcionCorta: "Estuche inteligente Smart Case con pantalla táctil integrada de 1.45 pulgadas.",
        descripcionLarga: "Primeros audífonos en incorporar una pantalla táctil en el estuche para controlar música, llamadas y ecualización sin tocar el celular. Ofrecen cancelación de ruido adaptativa y sonido JBL Pro Sound.",
        specs: {
            driver: "Dinámico de 10 mm",
            bateria: "Hasta 40 horas totales (10h auriculares + 30h estuche)",
            cancelacion: "True Adaptive Noise Cancelling",
            peso: "6.1 gramos por auricular"
        }
    },
    {
        id: 2,
        nombre: "Huawei FreeBuds Pro 5",
        marca: "Huawei",
        categoria: "In-Ear",
        precio: 1199000,
        destacado: true,
        imagen: "imagenes/huawei-freebuds-pro-5.png",
        descripcionCorta: "Buque insignia con doble transductor acústico planar + dinámico de 11mm y ANC 3.0.",
        descripcionLarga: "Audífonos de referencia con sonido de alta resolución Hi-Res. Cuentan con un transductor dinámico de 11mm para bajos profundos y un microdiafragma planar para frecuencias ultra altas de hasta 48 kHz. Cancelación de ruido inteligente ANC 3.0.",
        specs: {
            driver: "Doble motor (Dinámico 11mm + Planar micro)",
            bateria: "Hasta 33 horas con estuche (7h continuas)",
            cancelacion: "ANC Dinámico Inteligente 3.0 hasta 50 dB",
            peso: "5.8 gramos por auricular"
        }
    },
    {
        id: 3,
        nombre: "AirPods Pro 3",
        marca: "Apple",
        categoria: "In-Ear",
        precio: 1399000,
        imagen: "imagenes/airpods-pro-3.png",
        descripcionCorta: "Audio computacional avanzado con chip H3 y Audio Espacial personalizado.",
        descripcionLarga: "La nueva generación de audífonos de Apple con chip H3. Ofrecen el doble de cancelación de ruido activa, modo ambiente adaptativo de grado clínico y estuche MagSafe USB-C.",
        specs: {
            driver: "Transductor a medida de alta excursión",
            bateria: "Hasta 36 horas totales (8h continuas)",
            cancelacion: "Cancelación Activa de Ruido Pro de nivel clínico",
            peso: "5.3 gramos por auricular"
        }
    },
    {
        id: 4,
        nombre: "Sony WH-1000XM5",
        marca: "Sony",
        categoria: "Over-Ear",
        precio: 1849000,
        imagen: "imagenes/sony-wh-1000xm5.png",
        descripcionCorta: "Líder mundial en cancelación de ruido con procesador dual V1 + QN1 y 8 micrófonos.",
        descripcionLarga: "El estándar de la industria en cancelación activa de ruido con cúpula de fibra de carbono de 30mm. Su doble procesador elimina ruidos de media y alta frecuencia de forma instantánea. Soporta códec LDAC de alta resolución.",
        specs: {
            driver: "30 mm con compuesto de fibra de carbono",
            bateria: "30 horas con ANC activo (40h sin ANC)",
            cancelacion: "Auto NC Optimizer con procesadores V1 y QN1",
            peso: "250 gramos"
        }
    },
    {
        id: 5,
        nombre: "Bose QuietComfort Ultra Headphones",
        marca: "Bose",
        categoria: "Over-Ear",
        precio: 2290000,
        imagen: "imagenes/bose-quietcomfort-ultra-headphones.png",
        descripcionCorta: "Inmersión acústica tridimensional con Bose Immersive Audio y calibración CustomTune.",
        descripcionLarga: "Ofrecen sonido espacializado que sitúa la música directamente frente a ti. Su tecnología CustomTune analiza la forma única de tus oídos para personalizar el perfil de audio y el nivel de silencio.",
        specs: {
            driver: "Transductor electroacústico propietario Bose",
            bateria: "24 horas de autonomía continua",
            cancelacion: "Modos Silencio, Consciente e Inmersión total",
            peso: "252 gramos"
        }
    },
    {
        id: 6,
        nombre: "Sennheiser Momentum 4 Wireless",
        marca: "Sennheiser",
        categoria: "Over-Ear",
        precio: 1699000,
        imagen: "imagenes/sennheiser-momentum-4-wireless.png",
        descripcionCorta: "Firma acústica audiófila alemana con una autonomía colosal de 60 horas continuas.",
        descripcionLarga: "Diseñados para los amantes del sonido de alta fidelidad. Su driver de 42 mm entrega un balance sonoro impecable con agudos aireados y graves controlados. Su batería de 60 horas es líder en el mercado.",
        specs: {
            driver: "Dinámico de 42 mm inspirado en monitores de estudio",
            bateria: "60 horas ininterrumpidas con ANC activo",
            cancelacion: "ANC Adaptativo híbrido con modo transparencia",
            peso: "293 gramos"
        }
    },
    {
        id: 7,
        nombre: "Samsung Galaxy Buds3 Pro",
        marca: "Samsung",
        categoria: "In-Ear",
        precio: 999000,
        imagen: "imagenes/samsung-galaxy-buds3-pro.png",
        descripcionCorta: "Diseño Blade vanguardista con luces LED interactivas y audio Hi-Fi de 24 bits.",
        descripcionLarga: "Presentan un cuerpo angular con iluminación Blade LED y doble amplificador (woofer + tweeter planar). Incluyen cancelación adaptativa impulsada por Galaxy AI y certificación IP57.",
        specs: {
            driver: "Doble amplificador (Woofer dinámico + Tweeter planar)",
            bateria: "Hasta 30 horas con estuche",
            cancelacion: "ANC Adaptativo inteligente con detección de voz",
            peso: "5.4 gramos por auricular"
        }
    },
    {
        id: 8,
        nombre: "Sony WF-1000XM5",
        marca: "Sony",
        categoria: "In-Ear",
        precio: 1249000,
        imagen: "imagenes/sony-wf-1000xm5.png",
        descripcionCorta: "Diafragma Dynamic Driver X de 8.4mm y almohadillas de aislamiento de poliuretano.",
        descripcionLarga: "El pináculo del sonido true wireless de Sony. Incorpora el procesador integrado V2 y el chip QN2e, con soporte de códec de alta fidelidad LDAC y almohadillas de espuma viscoelástica.",
        specs: {
            driver: "Dynamic Driver X de 8.4 mm con diafragma multizona",
            bateria: "Hasta 24 horas (8h audífonos + 16h estuche)",
            cancelacion: "Doble procesador V2 + QN2e",
            peso: "5.9 gramos por auricular"
        }
    },
    {
        id: 9,
        nombre: "Beats Studio Pro",
        marca: "Beats",
        categoria: "Over-Ear",
        precio: 1499000,
        imagen: "imagenes/beats-studio-pro.png",
        descripcionCorta: "DAC interno USB-C para audio sin pérdidas Lossless y almohadillas UltraPlush.",
        descripcionLarga: "La entrega más precisa de Beats. Permite reproducir audio sin pérdida vía cable USB-C a 24 bits / 48 kHz. Sus almohadillas de cuero sintético UltraPlush ofrecen comodidad duradera.",
        specs: {
            driver: "Transductor de 40 mm con polímero de doble capa",
            bateria: "40 horas de reproducción (24h con ANC activo)",
            cancelacion: "Cancelación Activa de Ruido adaptativa",
            peso: "260 gramos"
        }
    },
    {
        id: 10,
        nombre: "Bowers & Wilkins Px7 S2e",
        marca: "Bowers & Wilkins",
        categoria: "Over-Ear",
        precio: 2099000,
        imagen: "imagenes/bowers-wilkins-px7-s2e.png",
        descripcionCorta: "DSP de 24 bits afinado con conos de biocelulosa angulados de 40 mm.",
        descripcionLarga: "Inspirados en los legendarios altavoces 800 Diamond de B&W. Cuentan con un motor digital DSP de 24 bits, conos de biocelulosa angulados dentro del auricular y acabados en aluminio y cuero.",
        specs: {
            driver: "Conos dinámicos de biocelulosa de 40 mm",
            bateria: "30 horas continuas con ANC",
            cancelacion: "Híbrida con 6 micrófonos acústicos",
            peso: "307 gramos"
        }
    },
    {
        id: 11,
        nombre: "Bose QuietComfort Ultra Earbuds",
        marca: "Bose",
        categoria: "In-Ear",
        precio: 1450000,
        imagen: "imagenes/bose-quietcomfort-ultra-earbuds.png",
        descripcionCorta: "La cancelación activa in-ear más potente del mercado con CustomTune.",
        descripcionLarga: "El silencio más profundo en formato compacto. El sistema CustomTune mide el conducto auditivo con una señal acústica y ajusta la cancelación de ruido al instante para tus oídos.",
        specs: {
            driver: "Microtransductor acústico propietario Bose",
            bateria: "Hasta 24 horas con estuche (6h continuas)",
            cancelacion: "Cancelación Activa de Ruido de clase mundial",
            peso: "6.2 gramos por auricular"
        }
    },
    {
        id: 12,
        nombre: "Nothing Ear",
        marca: "Nothing",
        categoria: "In-Ear",
        precio: 749000,
        imagen: "imagenes/nothing-ear.png",
        descripcionCorta: "Diseño icónico transparente con diafragma de cerámica pura y códec LHDC 5.0.",
        descripcionLarga: "Destacan por su diseño transparente y su transductor de cerámica de 11 mm, que otorga agudos cristalinos y respuesta rápida. Soporta códec de audio en alta resolución LHDC 5.0.",
        specs: {
            driver: "Diafragma de cerámica de 11 mm",
            bateria: "Hasta 40.5 horas totales (8.5h sin ANC)",
            cancelacion: "Smart ANC inteligente de hasta 45 dB",
            peso: "4.6 gramos por auricular"
        }
    },
    {
        id: 13,
        nombre: "Google Pixel Buds Pro 2",
        marca: "Google",
        categoria: "In-Ear",
        precio: 1090000,
        imagen: "imagenes/google-pixel-buds-pro-2.png",
        descripcionCorta: "Chip acústico Tensor A1 con inteligencia artificial integrada y diseño ultraliviano.",
        descripcionLarga: "Equipados con el primer procesador de audio diseñado por Google: el chip Tensor A1. Cancela el doble de ruido mediante Silent Seal 2.0 en un diseño ultraligero Twist-to-Adjust.",
        specs: {
            driver: "Dinámico de 11 mm con cámara de descompresión",
            bateria: "Hasta 30 horas con estuche (8h continuas con ANC)",
            cancelacion: "Silent Seal 2.0 impulsado por IA",
            peso: "4.7 gramos por auricular"
        }
    },
    {
        id: 14,
        nombre: "Marshall Major V",
        marca: "Marshall",
        categoria: "Over-Ear",
        precio: 799000,
        imagen: "imagenes/marshall-major-v.png",
        descripcionCorta: "Estilo retro con cuero texturizado, botón de latón dorado y más de 100 horas de batería.",
        descripcionLarga: "Herencia del rock clásico en tus oídos. Confeccionados con vinilo texturizado tipo cuero, botón multidireccional dorado y una autonomía impresionante de más de 100 horas inalámbricas.",
        specs: {
            driver: "Dinámicos de 40 mm sintonizados con sonido Marshall",
            bateria: "Más de 100 horas con carga rápida inalámbrica",
            cancelacion: "Aislamiento acústico pasivo de alta densidad",
            peso: "186 gramos"
        }
    },
    {
        id: 15,
        nombre: "Shure AONIC 50 Gen 2",
        marca: "Shure",
        categoria: "Over-Ear",
        precio: 1890000,
        imagen: "imagenes/shure-aonic-50-gen-2.png",
        descripcionCorta: "Monitor de estudio profesional con DAC de 32 bits y drivers de neodimio de 50 mm.",
        descripcionLarga: "Desarrollados por la legendaria casa de micrófonos de estudio Shure. Incorporan un DAC de 32 bits y transductores de 50 mm para revelar los detalles más finos de cualquier grabación.",
        specs: {
            driver: "Dinámicos con imán de neodimio de 50 mm",
            bateria: "Hasta 45 horas de reproducción",
            cancelacion: "Híbrida espacial con tecnología Snapdragon Sound",
            peso: "340 gramos"
        }
    },
    {
        id: 16,
        nombre: "Technics EAH-AZ80",
        marca: "Technics",
        categoria: "In-Ear",
        precio: 1380000,
        imagen: "imagenes/technics-eah-az80.png",
        descripcionCorta: "Diafragma de aleación de aluminio de 10 mm y conexión multipunto para 3 dispositivos.",
        descripcionLarga: "La división audiófila japonesa ofrece transductores de aluminio de 10 mm que reproducen medios y agudos naturales. Son pioneros en permitir conexión simultánea con 3 dispositivos Bluetooth.",
        specs: {
            driver: "Diafragma de aleación de aluminio de 10 mm",
            bateria: "Hasta 24 horas con estuche (7h continuas)",
            cancelacion: "Dual Hybrid Noise Cancelling",
            peso: "7.0 gramos por auricular"
        }
    },
    {
        id: 17,
        nombre: "Jabra Elite 10 Gen 2",
        marca: "Jabra",
        categoria: "In-Ear",
        precio: 1299000,
        imagen: "imagenes/jabra-elite-10-gen-2.png",
        descripcionCorta: "Comodidad Jabra ComfortFit semiabierta con Dolby Atmos 3D y estuche transmisor.",
        descripcionLarga: "Diseño ergonómico semiabierto que elimina la presión en el oído. Su estuche inteligente se puede conectar mediante cable a pantallas de aviones para transmitir audio inalámbrico.",
        specs: {
            driver: "Altavoces enriquecidos de 10 mm con Dolby Atmos",
            bateria: "Hasta 36 horas totales con estuche",
            cancelacion: "Jabra Advanced ANC (el doble de reducción)",
            peso: "5.7 gramos por auricular"
        }
    },
    {
        id: 18,
        nombre: "Anker Soundcore Space One Pro",
        marca: "Anker Soundcore",
        categoria: "Over-Ear",
        precio: 849000,
        imagen: "imagenes/anker-soundcore-space-one-pro.png",
        descripcionCorta: "Estructura plegable FlexiCurve ultracompacta con ANC de 4 etapas y audio LDAC.",
        descripcionLarga: "Diseño plegable que reduce su volumen a la mitad para transportarlo fácilmente. Su sistema de 6 micrófonos calibra la cancelación de ruido 3 veces por segundo para bloquear el entorno.",
        specs: {
            driver: "Transductor triple compuesto de 40 mm",
            bateria: "60 horas (40 horas con ANC activo)",
            cancelacion: "Sistema de 4 etapas con 6 micrófonos",
            peso: "286 gramos"
        }
    },
    {
        id: 19,
        nombre: "Dyson OnTrac",
        marca: "Dyson",
        categoria: "Over-Ear",
        precio: 2490000,
        imagen: "imagenes/dyson-ontrac.png",
        descripcionCorta: "Rango sonoro ultra ampliado de 6 Hz a 21 kHz con tapas de aluminio personalizables.",
        descripcionLarga: "Ingeniería de vanguardia con un rango de respuesta que abarca sub-bajos de 6 Hz. Sus tapas y almohadillas son modulares e intercambiables en acabados cerámicos y metálicos.",
        specs: {
            driver: "Neodimio de 40 mm a 16 ohmios optimizado",
            bateria: "55 horas continuas con ANC activado",
            cancelacion: "Algoritmo con muestreo 384.000 veces por segundo",
            peso: "451 gramos"
        }
    },
    {
        id: 20,
        nombre: "Bang & Olufsen Beoplay EX",
        marca: "Bang & Olufsen",
        categoria: "In-Ear",
        precio: 2190000,
        imagen: "imagenes/bang-olufsen-beoplay-ex.png",
        descripcionCorta: "Lujo escandinavo con cristal de espejo táctil, aluminio anodizado y drivers de 9.2mm.",
        descripcionLarga: "Construidos como una pieza de alta joyería en Dinamarca. Poseen una superficie de cristal templado de espejo táctil, marco de aluminio cepillado y sonido audiófilo con certificación IP57.",
        specs: {
            driver: "Neodimio electrodinámico de 9.2 mm",
            bateria: "Hasta 28 horas totales con estuche",
            cancelacion: "Cancelación Activa de Ruido Adaptativa",
            peso: "6.0 gramos por auricular"
        }
    }
];

// --------------------------------------------------------------------------
// 2. ESTADO DE LA APLICACIÓN
// --------------------------------------------------------------------------
let carrito = [];
let categoriaActiva = "todos";
let toastTimeout = null;

// --------------------------------------------------------------------------
// 3. REFERENCIAS AL DOM
// --------------------------------------------------------------------------
const header = document.getElementById("header");
const navegacion = document.getElementById("navegacion");
const btnMenuMovil = document.getElementById("btn-menu-movil");
const btnTema = document.getElementById("btn-tema");

const grillaProductos = document.getElementById("grilla-productos");
const buscadorInput = document.getElementById("buscador");
const btnLimpiarBusqueda = document.getElementById("btn-limpiar-busqueda");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const contadorResultados = document.getElementById("contador-resultados");

const btnDestacadoFicha = document.getElementById("btn-destacado-ficha");
const btnDestacadoCarrito = document.getElementById("btn-destacado-carrito");

// Modal
const modal = document.getElementById("modal-producto");
const modalCuerpo = document.getElementById("modal-cuerpo");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");

// Carrito
const carritoFondo = document.getElementById("carrito-fondo");
const btnAbrirCarrito = document.getElementById("btn-abrir-carrito");
const btnCerrarCarrito = document.getElementById("btn-cerrar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const subtotalCarrito = document.getElementById("subtotal-carrito");
const totalCarrito = document.getElementById("total-carrito");
const conteoCarrito = document.getElementById("conteo-carrito");
const carritoCantidadPanel = document.getElementById("carrito-cantidad-panel");
const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");
const btnCheckout = document.getElementById("btn-checkout");
const toastEl = document.getElementById("toast-notificacion");

// --------------------------------------------------------------------------
// 4. UTILIDADES (PRECIO, RESPALDO DE IMAGEN Y TOAST)
// --------------------------------------------------------------------------
function formatearPrecio(valor) {
    return "$ " + valor.toLocaleString("es-CO") + " COP";
}

/**
 * Si una imagen aún no está en la carpeta imagenes/, muestra un marcador
 * limpio minimalista en tonos plata/grafito sin enlaces externos.
 */
function escaparXML(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function manejarErrorImagen(img, nombre, categoria = "In-Ear", marca = "ESTENDO AUDIO") {
    img.onerror = null;
    const nombreSeguro = escaparXML(nombre.slice(0, 28));
    const marcaSegura = escaparXML(marca.toUpperCase());
    const esOverEar = categoria === "Over-Ear";
    const iconoSVG = esOverEar
        ? `
            <g transform="translate(130, 82)" fill="none" stroke="#1d1d1f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 92V68a52 52 0 0 1 104 0v24" stroke="#3a3a3c"/>
                <path d="M26 86V68a44 44 0 0 1 88 0v18" stroke="#86868b" stroke-width="2"/>
                <rect x="6" y="84" width="24" height="44" rx="11" fill="#e5e5ea" stroke="#1d1d1f"/>
                <rect x="110" y="84" width="24" height="44" rx="11" fill="#e5e5ea" stroke="#1d1d1f"/>
                <circle cx="18" cy="106" r="4" fill="#0071e3" stroke="none"/>
                <circle cx="122" cy="106" r="4" fill="#0071e3" stroke="none"/>
            </g>
        `
        : `
            <g transform="translate(120, 86)" fill="none" stroke="#1d1d1f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
                <rect x="34" y="42" width="92" height="72" rx="26" fill="#ffffff" stroke="#d2d2d7" stroke-width="3"/>
                <path d="M34 66h92" stroke="#d2d2d7" stroke-width="2.5"/>
                <circle cx="80" cy="79" r="3.5" fill="#0071e3" stroke="none"/>
                <ellipse cx="62" cy="40" rx="13" ry="11" fill="#e5e5ea" stroke="#1d1d1f"/>
                <rect x="57" y="49" width="9" height="24" rx="4.5" fill="#d2d2d7" stroke="#1d1d1f" stroke-width="3"/>
                <ellipse cx="98" cy="40" rx="13" ry="11" fill="#e5e5ea" stroke="#1d1d1f"/>
                <rect x="94" y="49" width="9" height="24" rx="4.5" fill="#d2d2d7" stroke="#1d1d1f" stroke-width="3"/>
            </g>
        `;

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
            <defs>
                <radialGradient id="bgGrad" cx="50%" cy="42%" r="65%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#ebebf0"/>
                </radialGradient>
            </defs>
            <rect width="400" height="400" fill="url(#bgGrad)"/>
            ${iconoSVG}
            <text x="200" y="270" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="12" font-weight="600" letter-spacing="2" fill="#0071e3" text-anchor="middle">${marcaSegura}</text>
            <text x="200" y="298" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="17" font-weight="700" fill="#1d1d1f" text-anchor="middle">${nombreSeguro}</text>
            <text x="200" y="324" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" fill="#6e6e73" text-anchor="middle">ESTENDO AUDIO · STUDIO RENDER</text>
        </svg>
    `;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function mostrarToast(mensaje) {
    if (!toastEl) return;
    toastEl.textContent = mensaje;
    toastEl.classList.add("visible");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.remove("visible");
    }, 2600);
}

// --------------------------------------------------------------------------
// 5. RENDERIZADO DEL CATÁLOGO Y FILTROS
// --------------------------------------------------------------------------
function renderizarCatalogo(lista) {
    if (contadorResultados) {
        const textoModelo = lista.length === 1 ? "modelo" : "modelos";
        contadorResultados.textContent = `Mostrando ${lista.length} ${textoModelo}`;
    }

    if (lista.length === 0) {
        grillaProductos.innerHTML = `
            <div class="sin-resultados">
                <p>No encontramos audífonos que coincidan con tu búsqueda.</p>
                <button type="button" class="btn btn-primario" id="btn-restablecer">Ver todos los modelos</button>
            </div>
        `;
        const btnRestablecer = document.getElementById("btn-restablecer");
        if (btnRestablecer) {
            btnRestablecer.addEventListener("click", () => {
                buscadorInput.value = "";
                btnLimpiarBusqueda.classList.add("oculto");
                categoriaActiva = "todos";
                botonesFiltro.forEach(b => {
                    const esTodos = b.getAttribute("data-categoria") === "todos";
                    b.classList.toggle("activo", esTodos);
                    b.setAttribute("aria-selected", esTodos ? "true" : "false");
                });
                filtrarCatalogo();
            });
        }
        return;
    }

    grillaProductos.innerHTML = lista.map((item, idx) => `
        <article class="tarjeta-producto revelar-tarjeta" style="--stagger: ${idx % 8};">
            <div>
                <div class="tarjeta-cabecera">
                    <span class="tarjeta-marca">${item.marca}</span>
                    <span class="tarjeta-etiqueta ${item.destacado ? "destacada" : ""}">
                        ${item.destacado ? "Destacado" : item.categoria}
                    </span>
                </div>

                <div class="tarjeta-img" data-abrir-modal="${item.id}">
                    <img src="${item.imagen}" alt="${item.nombre}" loading="lazy" onerror="manejarErrorImagen(this, '${item.nombre.replace(/'/g, "")}', '${item.categoria}', '${item.marca.replace(/'/g, "")}')">
                </div>

                <h3 class="tarjeta-titulo" data-abrir-modal="${item.id}">${item.nombre}</h3>
            </div>

            <div class="tarjeta-pie">
                <span class="tarjeta-precio">${formatearPrecio(item.precio)}</span>
                <div class="tarjeta-acciones">
                    <button type="button" class="btn-detalles" data-abrir-modal="${item.id}">Detalles</button>
                    <button type="button" class="btn-agregar-rapido" data-agregar-carrito="${item.id}" title="Agregar ${item.nombre} al carrito" aria-label="Agregar ${item.nombre} al carrito">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    observarTarjetas();
}

function filtrarCatalogo() {
    const texto = buscadorInput.value.toLowerCase().trim();

    const resultado = audifonos.filter(item => {
        const coincideCategoria = (categoriaActiva === "todos") || (item.categoria === categoriaActiva);
        const coincideTexto =
            item.nombre.toLowerCase().includes(texto) ||
            item.marca.toLowerCase().includes(texto) ||
            item.descripcionCorta.toLowerCase().includes(texto);

        return coincideCategoria && coincideTexto;
    });

    grillaProductos.classList.add("cambiando");
    setTimeout(() => {
        renderizarCatalogo(resultado);
        grillaProductos.classList.remove("cambiando");
    }, 120);
}

// --------------------------------------------------------------------------
// 6. VENTANA MODAL DE DETALLES
// --------------------------------------------------------------------------
function abrirModal(id) {
    const producto = audifonos.find(item => item.id === id);
    if (!producto) return;

    modalCuerpo.innerHTML = `
        <div class="modal-img-col">
            <img src="${producto.imagen}" alt="${producto.nombre}" onerror="manejarErrorImagen(this, '${producto.nombre.replace(/'/g, "")}', '${producto.categoria}', '${producto.marca.replace(/'/g, "")}')">
        </div>
        <div class="modal-info-col">
            <span class="modal-marca">${producto.marca} &middot; ${producto.categoria}</span>
            <h3 id="modal-titulo-producto">${producto.nombre}</h3>
            <div class="modal-precio">${formatearPrecio(producto.precio)}</div>
            <p class="modal-descripcion">${producto.descripcionLarga}</p>

            <ul class="modal-specs">
                <li><strong>Driver</strong><span>${producto.specs.driver}</span></li>
                <li><strong>Batería</strong><span>${producto.specs.bateria}</span></li>
                <li><strong>Cancelación</strong><span>${producto.specs.cancelacion}</span></li>
                <li><strong>Peso</strong><span>${producto.specs.peso}</span></li>
            </ul>

            <button type="button" class="btn btn-primario btn-bloque" id="btn-modal-agregar">
                Agregar al carrito
            </button>
        </div>
    `;

    document.getElementById("btn-modal-agregar").addEventListener("click", () => {
        agregarAlCarrito(producto.id);
        cerrarModal();
        abrirCarrito();
    });

    modal.classList.remove("oculto");
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    modal.classList.add("oculto");
    if (carritoFondo.classList.contains("oculto")) {
        document.body.style.overflow = "";
    }
}

// --------------------------------------------------------------------------
// 7. CARRITO DE COMPRAS Y WHATSAPP CHECKOUT
// --------------------------------------------------------------------------
function agregarAlCarrito(id) {
    const producto = audifonos.find(item => item.id === id);
    if (!producto) return;

    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });
    }

    renderizarCarrito(true);
    mostrarToast(`${producto.nombre} agregado a la bolsa`);
}

function cambiarCantidad(id, delta) {
    const item = carrito.find(entry => entry.id === id);
    if (!item) return;

    item.cantidad += delta;
    if (item.cantidad <= 0) {
        quitarDelCarrito(id);
        return;
    }

    renderizarCarrito(true);
}

function quitarDelCarrito(id) {
    const item = carrito.find(entry => entry.id === id);
    carrito = carrito.filter(entry => entry.id !== id);
    renderizarCarrito(true);
    if (item) {
        mostrarToast(`${item.nombre} eliminado de la bolsa`);
    }
}

function vaciarCarrito() {
    if (carrito.length === 0) return;
    carrito = [];
    renderizarCarrito(true);
    mostrarToast("Bolsa vaciada");
}

function renderizarCarrito(animarContador = false) {
    let totalItems = 0;
    let sumaTotal = 0;

    carrito.forEach(item => {
        totalItems += item.cantidad;
        sumaTotal += item.precio * item.cantidad;
    });

    conteoCarrito.textContent = totalItems;
    if (carritoCantidadPanel) carritoCantidadPanel.textContent = totalItems;
    conteoCarrito.classList.toggle("tiene-items", totalItems > 0);

    if (animarContador) {
        conteoCarrito.classList.remove("animar-badge");
        void conteoCarrito.offsetWidth;
        conteoCarrito.classList.add("animar-badge");
    }

    const totalFormateado = formatearPrecio(sumaTotal);
    if (subtotalCarrito) subtotalCarrito.textContent = totalFormateado;
    totalCarrito.textContent = totalFormateado;

    if (carrito.length === 0) {
        listaCarrito.innerHTML = `<p class="carrito-vacio">Tu bolsa está vacía. Explora el catálogo para agregar tus audífonos favoritos.</p>`;
        return;
    }

    listaCarrito.innerHTML = carrito.map(item => `
        <div class="carrito-item">
            <div class="carrito-item-thumb">
                <img src="${item.imagen}" alt="${item.nombre}" onerror="manejarErrorImagen(this, '${item.nombre.replace(/'/g, "")}', '${item.categoria || "In-Ear"}', '${item.marca || "ESTENDO"}')">
            </div>
            <div class="carrito-item-cuerpo">
                <div class="carrito-item-top">
                    <strong>${item.nombre}</strong>
                    <button type="button" class="carrito-item-btn-quitar" onclick="quitarDelCarrito(${item.id})">Eliminar</button>
                </div>
                <div class="carrito-item-bottom">
                    <div class="controles-cantidad">
                        <button type="button" class="btn-cant" onclick="cambiarCantidad(${item.id}, -1)" aria-label="Disminuir cantidad">&minus;</button>
                        <span>${item.cantidad}</span>
                        <button type="button" class="btn-cant" onclick="cambiarCantidad(${item.id}, 1)" aria-label="Aumentar cantidad">+</button>
                    </div>
                    <span class="carrito-item-subtotal">${formatearPrecio(item.precio * item.cantidad)}</span>
                </div>
            </div>
        </div>
    `).join("");
}

function abrirCarrito() {
    carritoFondo.classList.remove("oculto");
    document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
    carritoFondo.classList.add("oculto");
    if (modal.classList.contains("oculto")) {
        document.body.style.overflow = "";
    }
}

function realizarCheckout() {
    if (carrito.length === 0) {
        mostrarToast("Tu bolsa está vacía. Agrega al menos un producto.");
        return;
    }

    let sumaTotal = 0;
    let mensaje = "Hola ESTENDO AUDIO, deseo realizar el siguiente pedido:\n\n";

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        sumaTotal += subtotal;
        mensaje += `- ${item.cantidad}x ${item.nombre} (${formatearPrecio(subtotal)})\n`;
    });

    mensaje += `\nTotal: ${formatearPrecio(sumaTotal)}\nEnvío a Colombia.`;

    const url = `https://api.whatsapp.com/send?phone=573505433093&text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");

    vaciarCarrito();
    cerrarCarrito();
}

// --------------------------------------------------------------------------
// 8. ANIMACIONES CON INTERSECTION OBSERVER Y PARALLAX SUTIL
// --------------------------------------------------------------------------
const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function iniciarObservadorSecciones() {
    const elementos = document.querySelectorAll(".revelar");
    if (prefiereMenosMovimiento || !("IntersectionObserver" in window)) {
        elementos.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entradas, obs) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                obs.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(el => observer.observe(el));
}

function observarTarjetas() {
    const tarjetas = document.querySelectorAll(".revelar-tarjeta");
    if (prefiereMenosMovimiento || !("IntersectionObserver" in window)) {
        tarjetas.forEach(t => t.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entradas, obs) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                obs.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.08 });

    tarjetas.forEach(t => observer.observe(t));
}

function iniciarScrollEfectos() {
    let ticking = false;
    const imagenesParallax = document.querySelectorAll(".parallax-img");

    window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;

        window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            if (header) {
                header.classList.toggle("con-sombra", scrollY > 12);
            }

            if (!prefiereMenosMovimiento) {
                imagenesParallax.forEach(img => {
                    const rect = img.getBoundingClientRect();
                    const factor = parseFloat(img.getAttribute("data-parallax")) || 0;
                    const centro = rect.top + rect.height / 2 - window.innerHeight / 2;
                    const desplazamiento = Math.max(-24, Math.min(24, centro * factor));
                    img.style.transform = `translateY(${desplazamiento}px)`;
                });
            }

            ticking = false;
        });
    }, { passive: true });
}

// --------------------------------------------------------------------------
// 9. TEMA DÍA / NOCHE, EVENTOS E INICIALIZACIÓN
// --------------------------------------------------------------------------
function aplicarTema(tema) {
    const esOscuro = tema === "oscuro";
    document.body.classList.toggle("tema-oscuro", esOscuro);
    try {
        localStorage.setItem("estendo_tema", tema);
    } catch (e) {
        // Ignorar si localStorage no está disponible
    }
}

function iniciarTema() {
    let temaGuardado = "claro";
    try {
        temaGuardado = localStorage.getItem("estendo_tema") || "claro";
    } catch (e) {
        temaGuardado = "claro";
    }
    aplicarTema(temaGuardado);

    if (btnTema) {
        btnTema.addEventListener("click", () => {
            const esOscuroActual = document.body.classList.contains("tema-oscuro");
            const nuevoTema = esOscuroActual ? "claro" : "oscuro";
            aplicarTema(nuevoTema);
            mostrarToast(nuevoTema === "oscuro" ? "Modo noche activado" : "Modo día activado");
        });
    }
}

buscadorInput.addEventListener("input", () => {
    btnLimpiarBusqueda.classList.toggle("oculto", buscadorInput.value.trim() === "");
    filtrarCatalogo();
});

btnLimpiarBusqueda.addEventListener("click", () => {
    buscadorInput.value = "";
    btnLimpiarBusqueda.classList.add("oculto");
    buscadorInput.focus();
    filtrarCatalogo();
});

botonesFiltro.forEach(boton => {
    boton.addEventListener("click", () => {
        botonesFiltro.forEach(b => {
            b.classList.remove("activo");
            b.setAttribute("aria-selected", "false");
        });
        boton.classList.add("activo");
        boton.setAttribute("aria-selected", "true");
        categoriaActiva = boton.getAttribute("data-categoria");
        filtrarCatalogo();
    });
});

// Delegación de eventos en la grilla de productos
grillaProductos.addEventListener("click", (e) => {
    const btnAgregar = e.target.closest("[data-agregar-carrito]");
    if (btnAgregar) {
        agregarAlCarrito(Number(btnAgregar.getAttribute("data-agregar-carrito")));
        return;
    }

    const triggerModal = e.target.closest("[data-abrir-modal]");
    if (triggerModal) {
        abrirModal(Number(triggerModal.getAttribute("data-abrir-modal")));
    }
});

// Botones de la sección destacado
if (btnDestacadoFicha) {
    btnDestacadoFicha.addEventListener("click", () => abrirModal(2));
}
if (btnDestacadoCarrito) {
    btnDestacadoCarrito.addEventListener("click", () => agregarAlCarrito(2));
}

// Menú móvil
if (btnMenuMovil && navegacion) {
    btnMenuMovil.addEventListener("click", () => {
        const abierta = navegacion.classList.toggle("abierta");
        btnMenuMovil.classList.toggle("activo", abierta);
        btnMenuMovil.setAttribute("aria-expanded", abierta ? "true" : "false");
    });

    navegacion.querySelectorAll("a").forEach(enlace => {
        enlace.addEventListener("click", () => {
            navegacion.classList.remove("abierta");
            btnMenuMovil.classList.remove("activo");
            btnMenuMovil.setAttribute("aria-expanded", "false");
        });
    });
}

// Modal y Carrito
btnCerrarModal.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

btnAbrirCarrito.addEventListener("click", abrirCarrito);
btnCerrarCarrito.addEventListener("click", cerrarCarrito);
carritoFondo.addEventListener("click", (e) => {
    if (e.target === carritoFondo) cerrarCarrito();
});
btnVaciarCarrito.addEventListener("click", vaciarCarrito);
btnCheckout.addEventListener("click", realizarCheckout);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        cerrarModal();
        cerrarCarrito();
    }
});

// Inicialización al cargar
iniciarTema();
renderizarCatalogo(audifonos);
renderizarCarrito(false);
iniciarObservadorSecciones();
iniciarScrollEfectos();

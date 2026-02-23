document.addEventListener("DOMContentLoaded", function () {

    /*
    ============================================================
    FUNCIÓN: mostrarSeccion
    ------------------------------------------------------------
    Carga dinámicamente el contenido HTML desde un archivo externo
    usando fetch() y lo inserta dentro del contenedor indicado.
    ============================================================
    */
    function mostrarSeccion(seccionId, archivo) {

        fetch(archivo) // Solicita el archivo externo (html.html, css.html, js.html)
            .then(response => response.text()) // Convierte la respuesta en texto HTML
            .then(data => {

                // Inserta el contenido recibido dentro del contenedor correspondiente
                document.getElementById(seccionId).innerHTML = data;

                // Agrega un mensaje final dinámico al cargar la sección
                agregarMensajeFinal(seccionId);

            })
            .catch(error => {
                // Manejo de errores si el archivo no se encuentra o falla la petición
                console.error("Error cargando sección:", error);
            });
    }


    /*
    ============================================================
    CARGA INICIAL DE CONTENIDO
    ------------------------------------------------------------
    Se ejecuta una vez al iniciar la página para cargar
    automáticamente las tres secciones principales.
    ============================================================
    */
    mostrarSeccion("contenedor-html", "html.html");
    mostrarSeccion("contenedor-css", "css.html");
    mostrarSeccion("contenedor-js", "js.html");


    /*
    ============================================================
    DELEGACIÓN DE EVENTOS PARA BOTÓN JS
    ------------------------------------------------------------
    Como el contenido se carga dinámicamente con fetch(),
    el botón no existe al inicio del DOM.

    Por eso usamos delegación de eventos: escuchamos todos los
    clics del documento y verificamos si el elemento clickeado
    tiene la clase "js-button".
    ============================================================
    */
    document.addEventListener("click", function (e) {

       if (e.target.classList.contains("js-boton")) {

        const button = e.target;

        // Guardamos estado original
        const textoOriginal = "Haz clic aquí";
        const colorOriginal = "";

        // Cambiamos el botón
        button.textContent = "¡Gracias por presionarme!";
        button.style.backgroundColor = "#5254c4";

        // Después de 3 segundos vuelve al estado inicial
        setTimeout(() => {
            button.textContent = textoOriginal;
            button.style.backgroundColor = colorOriginal;
        }, 3000);
    }
    });
    

    /*
    ============================================================
    NAVEGACIÓN DE LA BARRA LATERAL
    ------------------------------------------------------------
    Controla qué sección se muestra cuando el usuario
    hace clic en un enlace del menú lateral.
    ============================================================
    */
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main > .seccion-principal"); // Solo las secciones principales directas del main, no tocar subsecciones

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault(); // Evita comportamiento por defecto del enlace

            const contentId = this.getAttribute("data-content");

            // Oculta todas las secciones
            sections.forEach(section => {
                section.style.display = "none";
            });

            // Muestra solo la sección seleccionada
            document.getElementById(contentId).style.display = "block";

            // Desplaza muy suave  al inicio de la página
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            // Actualiza clase activa del menú
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

        });
    });

});

// =============================================================
// Mensaje final dinámico para cualquier sección
// =============================================================
function agregarMensajeFinal(seccionId) {

    const contenedor = document.getElementById(seccionId);

    if (!contenedor) return;

    // Evita duplicados
    if (contenedor.querySelector(".mensaje-final")) return;

    // Extrae el nombre de la sección (html, css, js)
    const nombreSeccion = seccionId.replace("contenedor-", "").toUpperCase();

    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-final");
    mensaje.textContent = `✨ Gracias por visitar la sección ${nombreSeccion}. ¡Sigue explorando! 🚀`;

    mensaje.style.marginTop = "40px";
    mensaje.style.fontWeight = "bold";
    mensaje.style.opacity = "0";
    mensaje.style.transition = "opacity 0.6s ease";

    contenedor.appendChild(mensaje);

    // Animación suave
    setTimeout(() => {
        mensaje.style.opacity = "1";
    }, 100);
}
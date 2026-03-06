document.addEventListener("DOMContentLoaded", () => {

  /*
  ============================================================
  FUNCIÓN: mostrarSeccion
  ------------------------------------------------------------
  Carga dinámicamente contenido HTML externo mediante fetch()
  e inserta el contenido dentro del contenedor indicado.

  Luego agrega un mensaje dinámico al final de la sección.
  ============================================================
  */
  function mostrarSeccion(id, archivo) {

    fetch(archivo)
      .then(res => res.text())
      .then(data => {

        // Insertar contenido dinámico
        document.getElementById(id).innerHTML = data;

        // Agregar mensaje final dinámico
        agregarMensajeFinal(id);

      })
      .catch(error => {
        console.error("Error cargando sección:", error);
      });
  }


  /*
  ============================================================
  CARGA INICIAL DE LAS SECCIONES
  ------------------------------------------------------------
  Se ejecuta al iniciar la aplicación y carga
  todas las páginas internas.
  ============================================================
  */
  mostrarSeccion("content-html", "pages/html.html");
  mostrarSeccion("content-css", "pages/css.html");
  mostrarSeccion("content-js", "pages/js.html");


  /*
  ============================================================
  NAVEGACIÓN PRINCIPAL (SPA)
  ------------------------------------------------------------
  Controla qué sección se muestra al hacer clic en el menú.
  Utiliza clases CSS para mostrar/ocultar secciones.
  ============================================================
  */
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");

  links.forEach(link => {

    link.addEventListener("click", () => {

      // Oculta todas las secciones
      sections.forEach(s => s.classList.remove("active-section"));

      // Muestra solo la sección seleccionada
      const id = link.dataset.content;
      document.getElementById(id).classList.add("active-section");

      // Actualiza estado activo del menú
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // Cierra sidebar en móvil
      document.getElementById("sidebar").classList.remove("open");

      //subir el scroll al inicio de la sección
      document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    });

  });


  /*
  ============================================================
  BOTÓN HAMBURGUESA (MÓVIL)
  ------------------------------------------------------------
  Abre y cierra el menú lateral.
  ============================================================
  */
  document.getElementById("menu-toggle")
    .addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });


  /*
  ============================================================
  DELEGACIÓN DE EVENTOS - BOTÓN JS
  ------------------------------------------------------------
  Como el contenido se carga dinámicamente,
  usamos delegación de eventos para detectar
  clics en botones con clase "js-boton".
  ============================================================
  */
  document.addEventListener("click", e => {

    if (e.target.classList.contains("js-boton")) {

      const boton = e.target;
      const textoOriginal = "Haz clic aquí";

      boton.textContent = "¡Gracias!";
      boton.style.backgroundColor = "#5254c4";

      setTimeout(() => {
        boton.textContent = textoOriginal;
        boton.style.backgroundColor = "";
      }, 2000);
    }

  });

});


/*
============================================================
FUNCIÓN GLOBAL: agregarMensajeFinal
------------------------------------------------------------
Agrega un mensaje dinámico al final de cualquier sección
cargada mediante fetch().
============================================================
*/
function agregarMensajeFinal(seccionId) {

  const contenedor = document.getElementById(seccionId);

  if (!contenedor) return;

  // Evita duplicados
  if (contenedor.querySelector(".mensaje-final")) return;

  // Extrae nombre limpio (html, css, js)
  const nombre = seccionId.replace("content-", "").toUpperCase();

  const mensaje = document.createElement("p");
  mensaje.classList.add("mensaje-final");
  mensaje.textContent = `✨ Gracias por visitar la sección ${nombre}. ¡Sigue explorando! 🚀`;

  // Estilos dinámicos
  mensaje.style.marginTop = "40px";
  mensaje.style.fontWeight = "600";
  mensaje.style.opacity = "0";
  mensaje.style.transition = "opacity 0.6s ease";

  contenedor.appendChild(mensaje);

  // Animación suave
  setTimeout(() => {
    mensaje.style.opacity = "1";
  }, 100);
}
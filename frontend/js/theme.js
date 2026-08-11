/* =========================================================
GYMAPP - MODO CLARO / OSCURO
========================================================= */

(function () {

const STORAGE_KEY = "tema";

/* =====================================================
   OBTENER TEMA GUARDADO
   ===================================================== */

function obtenerTema() {

    const temaGuardado =
        localStorage.getItem(STORAGE_KEY);

    if (
        temaGuardado === "dark" ||
        temaGuardado === "light"
    ) {
        return temaGuardado;
    }

    return "light";
}


/* =====================================================
   APLICAR TEMA
   ===================================================== */

function aplicarTema(tema) {

    if (tema === "dark") {

        document.body.classList.add("dark-mode");

    } else {

        document.body.classList.remove("dark-mode");

    }

    localStorage.setItem(
        STORAGE_KEY,
        tema
    );

    actualizarBotonTema(tema);

}


/* =====================================================
   ACTUALIZAR BOTÓN
   ===================================================== */

function actualizarBotonTema(tema) {

    const boton =
        document.getElementById("themeToggle");

    if (!boton) return;

    if (tema === "dark") {

        boton.innerHTML = "☀️ Claro";

        boton.setAttribute(
            "aria-label",
            "Cambiar a modo claro"
        );

    } else {

        boton.innerHTML = "🌙 Oscuro";

        boton.setAttribute(
            "aria-label",
            "Cambiar a modo oscuro"
        );

    }

}


/* =====================================================
   CAMBIAR TEMA
   ===================================================== */

function cambiarTema() {

    const temaActual =
        obtenerTema();

    const nuevoTema =
        temaActual === "dark"
            ? "light"
            : "dark";

    aplicarTema(nuevoTema);

}


/* =====================================================
   HACER FUNCIÓN GLOBAL
   ===================================================== */

window.cambiarTema =
    cambiarTema;


/* =====================================================
   INICIALIZAR
   ===================================================== */

function inicializarTema() {

    const tema =
        obtenerTema();

    aplicarTema(tema);

    const boton =
        document.getElementById(
            "themeToggle"
        );

    if (boton) {

        boton.addEventListener(
            "click",
            cambiarTema
        );

    }

}


/* =====================================================
   ESPERAR AL HTML
   ===================================================== */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        inicializarTema
    );

} else {

    inicializarTema();

}

})();
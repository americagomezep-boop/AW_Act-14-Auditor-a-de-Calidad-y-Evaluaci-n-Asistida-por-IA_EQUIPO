// =======================================
// UTL TALENTMATCH
// APLICACION GENERAL
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    // Obtener la sesion actual
    const sesion = TalentAuth.obtenerSesion();

    // ===================================
    // MOSTRAR NOMBRE DEL USUARIO
    // ===================================

    const nombreUsuario = document.querySelectorAll(
        "[data-usuario]"
    );

    if (sesion) {

        nombreUsuario.forEach(elemento => {
            elemento.textContent = sesion.nombre;
        });

    }

    // ===================================
    // CONTROLAR ENLACES DE ADMINISTRADOR
    // ===================================

    const enlacesAdmin = document.querySelectorAll(
        "[data-rol='admin']"
    );

    enlacesAdmin.forEach(enlace => {

        enlace.classList.toggle(
            "d-none",
            !sesion || sesion.rol !== "admin"
        );

    });

    // ===================================
    // CERRAR SESION
    // ===================================

    const botonesSalir = document.querySelectorAll(
        "[data-cerrar-sesion]"
    );

    botonesSalir.forEach(boton => {

        boton.addEventListener("click", (event) => {

            event.preventDefault();

            TalentAuth.cerrarSesion();

        });

    });

});



document.addEventListener("DOMContentLoaded", () => {

    const modalElemento = document.getElementById("modalFavorito");
    const textoFavorito = document.getElementById("textoFavorito");

    if (!modalElemento || !textoFavorito) return;

    const modal = new bootstrap.Modal(modalElemento);

    let vacanteSeleccionada = null;

    // Detectar clics incluso en botones creados dinámicamente
    document.addEventListener("click", (event) => {

        const boton = event.target.closest(".btn-favorito");

        if (!boton) return;

        vacanteSeleccionada = {
            id: boton.dataset.id,
            puesto: boton.dataset.puesto,
            empresa: boton.dataset.empresa,
            ubicacion: boton.dataset.ubicacion,
            salario: boton.dataset.salario,
            modalidad: boton.dataset.modalidad,
            descripcion: boton.dataset.descripcion
        };

        textoFavorito.textContent =
            "Seleccionaste: " +
            vacanteSeleccionada.puesto +
            " - " +
            vacanteSeleccionada.empresa;

        modal.show();

    });

    // Guardar al aceptar
    const btnAceptar = modalElemento.querySelector(".btn-primary");

    btnAceptar.addEventListener("click", () => {

        if (!vacanteSeleccionada) return;

        let favoritos = JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

        const existe = favoritos.some(f =>
            String(f.id) === String(vacanteSeleccionada.id)
        );

        if (existe) {
            alert("Esta vacante ya está guardada en favoritos.");
            return;
        }

        favoritos.push(vacanteSeleccionada);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        alert("¡Vacante guardada en favoritos!");

        vacanteSeleccionada = null;

    });

});

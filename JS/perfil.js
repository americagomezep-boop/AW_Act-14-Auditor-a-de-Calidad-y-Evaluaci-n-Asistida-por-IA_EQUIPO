
const formPerfil = document.getElementById("formPerfil");
const btnEditarPerfil = document.getElementById("btnEditarPerfil");

const carreraPerfil = document.getElementById("carreraPerfil");
const habilidadesPerfil = document.getElementById("habilidadesPerfil");
const experienciaPerfil = document.getElementById("experienciaPerfil");
const interesesPerfil = document.getElementById("interesesPerfil");

const sesionPerfil = TalentAuth.obtenerSesion();
let CLAVE_PERFIL = "talentmatch_perfil";

if (sesionPerfil) {
    CLAVE_PERFIL = "talentmatch_perfil_" + sesionPerfil.correo;
} else {
    CLAVE_PERFIL = "talentmatch_perfil";
}

// Cargar el perfil al abrir la página
function cargarPerfil() {
    const perfil = JSON.parse(localStorage.getItem(CLAVE_PERFIL)) || {};

    carreraPerfil.value = perfil.carrera || "";
    habilidadesPerfil.value = perfil.habilidades || "";
    experienciaPerfil.value = perfil.experiencia || "";
    interesesPerfil.value = perfil.intereses || "";
}

// Permitir editar
btnEditarPerfil.addEventListener("click", () => {
    carreraPerfil.disabled = false;
    habilidadesPerfil.disabled = false;
    experienciaPerfil.disabled = false;
    interesesPerfil.disabled = false;

    carreraPerfil.focus();
});

// Guardar cambios
formPerfil.addEventListener("submit", (event) => {
    event.preventDefault();

    const perfil = {
        carrera: carreraPerfil.value.trim(),
        habilidades: habilidadesPerfil.value.trim(),
        experiencia: experienciaPerfil.value.trim(),
        intereses: interesesPerfil.value.trim()
    };

    localStorage.setItem(CLAVE_PERFIL, JSON.stringify(perfil));

    alert("Perfil actualizado correctamente.");
});

document.addEventListener("DOMContentLoaded", cargarPerfil);

const formularioRegistro = document.getElementById("registroForm");

const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const correo = document.getElementById("correo");
const contrasena = document.getElementById("contrasena");
const carrera = document.getElementById("carrera");

// Escuchar el envío del formulario
formularioRegistro.addEventListener("submit", async (event) => {

    // Evitar que la página se recargue
    event.preventDefault();

    // Crear objeto del nuevo usuario
    const nuevoUsuario = {

        nombre: nombre.value.trim(),
        edad: edad.value,
        correo: correo.value.trim().toLowerCase(),
        contrasena: contrasena.value,
        carrera: carrera.value,
        rol: "egresado"

    };

    // Validar que los campos estén completos
    if (
        !nuevoUsuario.nombre ||
        !nuevoUsuario.edad ||
        !nuevoUsuario.correo ||
        !nuevoUsuario.contrasena ||
        !nuevoUsuario.carrera
    ) {

        alert("Completa todos los campos.");
        return;

    }

    // Validar edad
    if (Number(nuevoUsuario.edad) < 16 ||
        Number(nuevoUsuario.edad) > 100) {

        alert("Ingresa una edad válida.");
        return;

    }

    // Registrar usuario
    const resultado = await TalentAuth.registrar(nuevoUsuario);

    // Si hay un error
    if (!resultado.ok) {

        alert(resultado.mensaje);
        return;

    }

    // Mostrar mensaje de éxito
    alert("¡Registro exitoso! Bienvenido a UTL TalentMatch.");

    // Redirigir al Dashboard
    window.location.href = "dashboard.html";

});

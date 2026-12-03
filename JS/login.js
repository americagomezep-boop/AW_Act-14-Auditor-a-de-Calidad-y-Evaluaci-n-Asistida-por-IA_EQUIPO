// Obtener elementos del formulario
const formularioLogin = document.getElementById("loginForm");

const correoLogin = document.getElementById("correo");
const contraseñaLogin = document.getElementById("contraseña");

// Escuchar el envio del formulario
formularioLogin.addEventListener("submit", async (event) => {

    // Evitar que la pagina se recargue
    event.preventDefault();

    // Obtener los valores ingresados
    const correo = correoLogin.value.trim().toLowerCase();
    const contraseña = contraseñaLogin.value;

    // Validar que no esten vacios
    if (!correo || !contraseña) {

        alert("Ingresa tu correo y contraseña.");
        return;

    }
    // Validar las credenciales con auth.js
    const resultado = await TalentAuth.iniciarSesion(
        correo,
        contraseña
    );

    // Si las credenciales son incorrectas
    if (!resultado.ok) {

        alert(resultado.mensaje);
        return;

    }
    // Si el inicio de sesion es correcto
    alert("¡Inicio de sesión exitoso!");
    // Redireccionar segun el tipo de usuario
    window.location.href = resultado.destino;
});

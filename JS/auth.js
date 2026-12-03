// Claves de almacenamiento
const CLAVE_USUARIOS = "talentmatch_usuarios";
const CLAVE_SESION = "talentmatch_sesion";
function obtenerUsuarios() {

    return JSON.parse(
        localStorage.getItem(CLAVE_USUARIOS)
    ) || [];

}
async function generarHash(contrasena) {

    const datos = new TextEncoder().encode(contrasena);

    const resultado = await crypto.subtle.digest(
        "SHA-256",
        datos
    );

    return Array.from(new Uint8Array(resultado))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

}
async function registrar(nuevoUsuario) {

    let usuarios = obtenerUsuarios();

    // Normalizar correo
    nuevoUsuario.correo = nuevoUsuario.correo
        .trim()
        .toLowerCase();

    // Comprobar si el correo ya existe
    const existe = usuarios.some(
        usuario => usuario.correo === nuevoUsuario.correo
    );

    if (existe) {

        return {
            ok: false,
            mensaje: "Este correo ya está registrado."
        };

    }

    // Crear usuario para guardar
    const usuarioGuardado = {

        nombre: nuevoUsuario.nombre,
        edad: nuevoUsuario.edad,
        correo: nuevoUsuario.correo,

        passwordHash: await generarHash(
            nuevoUsuario.contrasena
        ),

        carrera: nuevoUsuario.carrera,
        rol: "egresado"

    };

    // Agregar usuario al arreglo
    usuarios.push(usuarioGuardado);

    // Guardar usuarios
    localStorage.setItem(
        CLAVE_USUARIOS,
        JSON.stringify(usuarios)
    );

    // Crear sesión automáticamente
    sessionStorage.setItem(
        CLAVE_SESION,
        JSON.stringify({
            nombre: usuarioGuardado.nombre,
            correo: usuarioGuardado.correo,
            carrera: usuarioGuardado.carrera,
            rol: usuarioGuardado.rol
        })
    );

    return {
        ok: true,
        mensaje: "Usuario registrado correctamente."
    };

}
async function iniciarSesion(correo, contrasena) {

    // Normalizar correo
    correo = correo.trim().toLowerCase();

    // CUENTA ADMINISTRATIVA DE DEMOSTRACIÓN
    if (
        correo === "admin@utl.edu.mx" &&
        contrasena === "Admin123!"
    ) {

        sessionStorage.setItem(
            CLAVE_SESION,
            JSON.stringify({
                nombre: "Administrador",
                correo: correo,
                rol: "admin"
            })
        );

        return {
            ok: true,
            destino: "administrador.html"
        };

    }
    // Obtener usuarios registrados
    const usuarios = obtenerUsuarios();

    // Generar hash de contraseña ingresada
    const hash = await generarHash(contrasena);

    // Buscar coincidencia
    const usuario = usuarios.find(
        u => u.correo === correo &&
             u.passwordHash === hash
    );

    // Si no existe el usuario
    if (!usuario) {

        return {
            ok: false,
            mensaje: "Correo o contraseña incorrectos."
        };

    }
    // Guardar sesión
    sessionStorage.setItem(
        CLAVE_SESION,
        JSON.stringify({
            nombre: usuario.nombre,
            correo: usuario.correo,
            carrera: usuario.carrera,
            rol: usuario.rol
        })
    );

    return {
        ok: true,
        destino: "dashboard.html"
    };

}
function obtenerSesion() {

    return JSON.parse(
        sessionStorage.getItem(CLAVE_SESION)
    );

}
function protegerPagina(rolesPermitidos) {

    const sesion = obtenerSesion();

    // Si no hay sesión, enviar al Login
    if (!sesion) {

        window.location.href = "login.html";
        return;

    }

    // Si el rol no está autorizado
    if (!rolesPermitidos.includes(sesion.rol)) {

        if (sesion.rol === "admin") {

            window.location.href = "administrador.html";

        } else {

            window.location.href = "dashboard.html";

        }

    }

}
function cerrarSesion() {

    sessionStorage.removeItem(CLAVE_SESION);

    window.location.href = "index.html";

}
window.TalentAuth = {

    registrar,
    iniciarSesion,
    obtenerSesion,
    protegerPagina,
    cerrarSesion

};

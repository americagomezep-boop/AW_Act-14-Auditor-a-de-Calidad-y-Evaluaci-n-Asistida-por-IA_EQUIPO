
// =======================================
// UTL TALENTMATCH
// RESULTADOS DE VACANTES - API ADZUNA
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const listaVacantes = document.getElementById("listaVacantes");
    const totalVacantes = document.getElementById("totalVacantes");

    if (!listaVacantes || !totalVacantes) {
        console.error("No se encontraron los elementos de resultados.");
        return;
    }

    // Recuperar criterios guardados en la búsqueda
    const busqueda = JSON.parse(
        sessionStorage.getItem("busquedaActual")
    ) || {};

    // Si no escribieron palabra clave, utilizar la categoría
    const categorias = {
        tecnologia: "desarrollador",
        diseno: "diseñador",
        administracion: "administrativo",
        marketing: "marketing"
    };

    let palabra = busqueda.palabraClave;

    if (!palabra) {
        palabra = categorias[busqueda.categoria] || "empleos";
    }

    // Consultar vacantes al backend
    async function cargarVacantes() {

        try {

            listaVacantes.innerHTML =
                '<p class="text-center">Consultando oportunidades...</p>';

            totalVacantes.textContent =
                "Buscando oportunidades...";

            const parametros = new URLSearchParams({
                palabra: palabra,
                ubicacion: "Mexico",
                pagina: "1"
            });

            const respuesta = await fetch(
                "http://localhost:3000/api/vacantes?" +
                parametros.toString()
            );

            if (!respuesta.ok) {
                throw new Error("Error al consultar el servidor.");
            }

            const datos = await respuesta.json();

            const vacantes = datos.vacantes || [];

            totalVacantes.textContent =
                "Se encontraron " + datos.total +
                " oportunidades laborales.";

            listaVacantes.innerHTML = "";

            if (vacantes.length === 0) {
                listaVacantes.innerHTML =
                    '<p class="text-center">No se encontraron vacantes. Intenta con otra búsqueda.</p>';
                return;
            }

            // Mostrar las vacantes
            vacantes.forEach(vacante => {

                const tarjeta = document.createElement("div");
                tarjeta.className = "card shadow-sm mb-3";

                const cuerpo = document.createElement("div");
                cuerpo.className = "card-body";

                const titulo = document.createElement("h5");
                titulo.className = "card-title fw-bold";
                titulo.textContent = vacante.title || "Puesto sin título";

                const empresa = document.createElement("p");
                empresa.textContent =
                    "Empresa: " +
                    (vacante.company?.display_name || "No especificada");

                const ubicacion = document.createElement("p");
                ubicacion.textContent =
                    "Ubicación: " +
                    (vacante.location?.display_name || "No especificada");

                const salario = document.createElement("p");

                if (vacante.salary_min || vacante.salary_max) {

                    let textoSalario = "Salario publicado: ";

                    if (vacante.salary_min) {
                        textoSalario += "$" +
                            Number(vacante.salary_min).toLocaleString("es-MX");
                    }

                    if (vacante.salary_max) {
                        textoSalario += " - $" +
                            Number(vacante.salary_max).toLocaleString("es-MX");
                    }

                    salario.textContent = textoSalario;

                } else {
                    salario.textContent = "Salario: No especificado";
                }

                const modalidad = document.createElement("p");
                modalidad.textContent =
                    "Tipo de contrato: " +
                    (vacante.contract_time === "full_time"
                        ? "Tiempo completo"
                        : vacante.contract_time === "part_time"
                            ? "Medio tiempo"
                            : "No especificado");

                const descripcion = document.createElement("p");
                descripcion.className = "text-muted";

                const textoDescripcion =
                    vacante.description || "Sin descripción disponible.";

                descripcion.textContent =
                    textoDescripcion.length > 250
                        ? textoDescripcion.substring(0, 250) + "..."
                        : textoDescripcion;

                // Botón para guardar en favoritos
                const botonFavorito = document.createElement("button");

                botonFavorito.type = "button";
                botonFavorito.className = "btn btn-outline-primary btn-favorito";
                botonFavorito.innerHTML =
                    '<i class="bi bi-star-fill"></i> Agregar a favoritos';

                botonFavorito.dataset.id = String(vacante.id || "");
                botonFavorito.dataset.puesto = vacante.title || "Puesto sin título";
                botonFavorito.dataset.empresa =
                    vacante.company?.display_name || "No especificada";
                botonFavorito.dataset.ubicacion =
                    vacante.location?.display_name || "No especificada";
                botonFavorito.dataset.salario = salario.textContent;
                botonFavorito.dataset.modalidad = modalidad.textContent;
                botonFavorito.dataset.descripcion = textoDescripcion;

                // Enlace para consultar la vacante original
                const enlace = document.createElement("a");
                enlace.className = "btn btn-primary ms-2";
                enlace.textContent = "Ver vacante";
                enlace.href = vacante.redirect_url || "#";
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";

                cuerpo.append(
                    titulo,
                    empresa,
                    ubicacion,
                    salario,
                    modalidad,
                    descripcion,
                    botonFavorito,
                    enlace
                );

                tarjeta.appendChild(cuerpo);
                listaVacantes.appendChild(tarjeta);

            });

        } catch (error) {

            console.error("Error al cargar vacantes:", error);

            totalVacantes.textContent =
                "No fue posible cargar las oportunidades.";

            listaVacantes.innerHTML =
                '<p class="text-center text-danger">Ocurrió un error al consultar Adzuna. Comprueba que tu servidor esté funcionando.</p>';

        }

    }

    cargarVacantes();

});

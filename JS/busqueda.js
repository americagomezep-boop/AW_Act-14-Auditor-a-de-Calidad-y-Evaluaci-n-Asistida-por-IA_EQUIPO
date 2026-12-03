
// Obtener elementos del formulario
const formBusqueda = document.getElementById("formBusqueda");
const palabraClave = document.getElementById("palabraClave");
const categoria = document.getElementById("categoria");
const modalidad = document.getElementById("modalidad");
const tipo = document.getElementById("tipo");
const salario = document.getElementById("salario");

// Comprobar que existan los elementos
if (formBusqueda && palabraClave && categoria && modalidad && tipo && salario) {

    formBusqueda.addEventListener("submit", (event) => {

        event.preventDefault();

        const busqueda = {
            palabraClave: palabraClave.value.trim(),
            categoria: categoria.value,
            modalidad: modalidad.value,
            tipo: tipo.value,
            salario: salario.value
        };

        let historial = JSON.parse(
            sessionStorage.getItem("historialBusquedas")
        ) || [];

        historial.push(busqueda);

        sessionStorage.setItem(
            "historialBusquedas",
            JSON.stringify(historial)
        );

        sessionStorage.setItem(
            "busquedaActual",
            JSON.stringify(busqueda)
        );

        console.log("Búsqueda guardada:", busqueda);

        alert("¡Los criterios de búsqueda se guardaron correctamente!");

        window.location.href = "resultados.html";

    });

} else {
    console.error("No se encontraron todos los elementos del formulario.");
}

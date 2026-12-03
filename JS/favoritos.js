
const contenedorFavoritos = document.getElementById("contenedorFavoritos");
const mensajeSinFavoritos = document.getElementById("mensajeSinFavoritos");

function mostrarFavoritos() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    contenedorFavoritos.innerHTML = "";

    if (favoritos.length === 0) {
        mensajeSinFavoritos.textContent = "Aún no has guardado ninguna vacante.";
        return;
    }

    mensajeSinFavoritos.textContent = "";

    favoritos.forEach((vacante, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "col-12 col-md-6";

        const card = document.createElement("article");
        card.className = "card h-100 shadow-sm";

        const cuerpo = document.createElement("div");
        cuerpo.className = "card-body";

        const puesto = document.createElement("h5");
        puesto.className = "card-title";
        puesto.textContent = vacante.puesto;

        const empresa = document.createElement("p");
        empresa.textContent = "Empresa: " + vacante.empresa;

        const ubicacion = document.createElement("p");
        ubicacion.textContent = "Ubicación: " + vacante.ubicacion;

        const salario = document.createElement("p");
        salario.textContent = "Salario: " + vacante.salario;

        const modalidad = document.createElement("p");
        modalidad.textContent = "Modalidad: " + vacante.modalidad;

        const descripcion = document.createElement("p");
        descripcion.className = "text-muted";
        descripcion.textContent = vacante.descripcion;

        const btnEliminar = document.createElement("button");
        btnEliminar.className = "btn btn-outline-danger btn-sm";
        btnEliminar.textContent = "Eliminar favorito";

        btnEliminar.addEventListener("click", () => {
            eliminarFavorito(index);
        });

        cuerpo.append(puesto, empresa, ubicacion, salario, modalidad, descripcion, btnEliminar);
        card.appendChild(cuerpo);
        tarjeta.appendChild(card);
        contenedorFavoritos.appendChild(tarjeta);
    });
}

function eliminarFavorito(index) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.splice(index, 1);

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    mostrarFavoritos();
}

document.addEventListener("DOMContentLoaded", mostrarFavoritos);

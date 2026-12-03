
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta principal para comprobar que el servidor funciona
app.get("/", (req, res) => {
    res.json({
        mensaje: "Servidor UTL TalentMatch funcionando correctamente"
    });
});

// Consultar vacantes en Adzuna
app.get("/api/vacantes", async (req, res) => {
    try {
        const palabra = req.query.palabra || "desarrollador";
        const ubicacion = req.query.ubicacion || "Mexico";
        const pagina = Number(req.query.pagina) || 1;

        if (!process.env.ADZUNA_APP_ID || !process.env.ADZUNA_APP_KEY) {
            return res.status(500).json({
                mensaje: "Faltan las credenciales de Adzuna en el archivo .env"
            });
        }

        if (!Number.isInteger(pagina) || pagina < 1 || pagina > 50) {
            return res.status(400).json({
                mensaje: "El número de página no es válido"
            });
        }

        const parametros = new URLSearchParams({
            app_id: process.env.ADZUNA_APP_ID,
            app_key: process.env.ADZUNA_APP_KEY,
            results_per_page: "10",
            what: palabra,
            where: ubicacion,
            "content-type": "application/json"
        });

        const url = `https://api.adzuna.com/v1/api/jobs/mx/search/${pagina}?${parametros.toString()}`;

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            const detalle = await respuesta.text();
            console.error("Error de Adzuna:", respuesta.status, detalle);

            return res.status(respuesta.status).json({
                mensaje: "No fue posible consultar las vacantes en Adzuna"
            });
        }

        const datos = await respuesta.json();

        res.json({
            total: datos.count || 0,
            pagina: datos.page || pagina,
            vacantes: datos.results || []
        });

    } catch (error) {
        console.error("Error del servidor:", error);

        res.status(500).json({
            mensaje: "Ocurrió un error al consultar las vacantes"
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`UTL TalentMatch funcionando en http://localhost:${PORT}`);
});

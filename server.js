const express = require("express");
const bodyParser = require("body-parser");
const conexion = require("./db"); 
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// RUTA DE INICIO (El nuevo HTML con fondo amarillo y Hornet)
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// RUTA DE REGISTRO (Tu formulario actual)
app.get("/registro", (req, res) => {
    res.sendFile(__dirname + "/public/registro.html");
});

app.post("/guardar", async (req, res) => {
    const { nombre, correo, plataforma, novedades } = req.body;
    const quiereNovedades = novedades === '1' ? 1 : 0;

    if (!nombre || !correo || !plataforma) {
        return res.send("<h2>Error: Todos los campos son obligatorios</h2> <a href='/registro'>volver</a>");
    }

    try {
        const sql = "INSERT INTO registro_game (nombre, correo, plataforma, recibir_novedades) VALUES (?, ?, ?, ?)";
        await conexion.query(sql, [nombre, correo, plataforma, quiereNovedades]);
        res.redirect("/listar");
    } catch (err) {
        console.error("Error al guardar:", err.message);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.send("<h2>Este correo ya está registrado</h2> <a href='/registro'>volver</a>");
        }
        return res.send("<h2>Error al guardar en la base de datos</h2> <a href='/registro'>volver</a>");
    }
});

app.get("/listar", async (req, res) => {
    try {
        const [filas] = await conexion.query("SELECT * FROM registro_game");
        
        let tabla = `
        <style>
            @import url('https://fonts.googleapis.com');
            body {
    /* Fondo con imagen única y pantalla completa */
    background-image: url('./img/FONDOUWU.jpeg');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    background-attachment: fixed;

    color: #e0d8d0;
    font-family: 'Quicksand', sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 50px;
    min-height: 100vh;
    margin: 0;
    overflow-x: hidden; 
}

            h1 {
                font-family: 'Cinzel', serif;
                color: #3accc0;
                text-transform: uppercase;
                letter-spacing: 4px;
                text-shadow: 0 0 15px rgba(95, 186, 189, 0.5);
                z-index: 10;
            }

            table {
                width: 90%;
                max-width: 1000px;
                border-collapse: collapse;
                background-color: rgba(15, 10, 10, 0.95);
                border: 2px solid #36afbe;
                box-shadow: 0 0 30px rgba(0,0,0,0.9);
                z-index: 10;
            }

            th { background-color: #39867a; color: #5259b3; padding: 15px; border-bottom: 2px solid #6a2aa6; font-family: 'Cinzel'; text-transform: uppercase; }
            td { padding: 12px; border: 1px solid #331111; text-align: center; color: #d1c4b2; }

            .btn-volver {
                margin-top: 30px;
                color: #4896a0;
                text-decoration: none;
                font-family: 'Cinzel', serif;
                border: 1px solid #1c148b;
                padding: 10px 20px;
                z-index: 10;
                transition: 0.3s;
                text-transform: uppercase;
            }

            .btn-volver:hover {
                background: #ffffff;
                color: #39a6aa;
                box-shadow: 0 0 15px #23259e;
            }
        </style>

        <h1>¡LA AVENTURA TE LLAMA!</h1>
        <table>
            <thead>
                <tr><th>ID</th><th>Nickname</th><th>Correo</th><th>Plataforma</th><th>Notificaciones</th><th>Fecha</th></tr>
            </thead>
            <tbody>`;

        filas.forEach(f => {
            const recibeNoticias = f.recibir_novedades ? "✅" : "❌";
            tabla += `
            <tr>
                <td>${f.id}</td>
                <td><strong style="color:#ff4d4d">${f.nombre}</strong></td>
                <td>${f.correo}</td>
                <td>${f.plataforma}</td>
                <td>${recibeNoticias}</td>
                <td>${new Date(f.fecha_registro).toLocaleString()}</td>
            </tr>`;
        });

        tabla += `</tbody></table><a href='/' class='btn-volver'>VOLVER AL GRAN MUNDO</a>`;
        res.send(tabla);
    } catch (err) {
        console.error("Error al obtener datos:", err.message);
        res.send("<h2>Error al obtener los datos</h2> <a href='/'>volver</a>");
    }
});

app.listen(PORT, () => console.log(`Servidor de Beta corriendo en: http://localhost:${PORT}`));

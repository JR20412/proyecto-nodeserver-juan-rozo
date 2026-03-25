const mysql = require('mysql2');

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "registro_usuarios",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convertir a promesas
const poolPromise = pool.promise();

// Exportar pool con promesas
module.exports = poolPromise;
const http = require('http');

// Hacer una solicitud al servidor
http.get('http://localhost:3000/', (res) => {
    console.log(`Estado: ${res.statusCode}`);
    if (res.statusCode === 200) {
        console.log("✓ Servidor está respondiendo correctamente");
    }
    res.on('end', () => process.exit(0));
}).on('error', (err) => {
    console.error("✗ Error conectando al servidor:", err.message);
    process.exit(1);
});

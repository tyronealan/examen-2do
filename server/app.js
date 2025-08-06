const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir archivos estáticos de la carpeta video-player
app.use(express.static(path.join(__dirname, './')));

// Ruta para servir index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, './index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>¡Proyecto Funcionando!</h1><p>La conexión con Render.com ha sido exitosa.</p>');
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
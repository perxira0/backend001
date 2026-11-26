const express = require('express');
const produtoController = require('../controller/produtoController');

const app = express();
const PORTA = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API da Mercearia Bom Preço funcionando');
});

app.get('/produtos', produtoController.listar);
app.get('/produtos/:id', produtoController.buscar);

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});

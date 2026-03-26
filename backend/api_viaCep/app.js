import express from "express";

const app = express();

app.get("/", async (req, res) => {
    res.status(200).send("Api Funcionando");
});

app.get("/cep/:cep", async (req, res) => {
    const cep = req.params.cep;
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();
    res.status(200).json(dados);
});

app.listen(3000, () => {
    console.log("Servidor iniciado na porta http://localhost:3000");
});
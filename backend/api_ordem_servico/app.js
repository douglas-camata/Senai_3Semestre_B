import express from "express";
import { BD, testarConexao } from "./db.js";
import rotasUsuarios from "./src/routes/rotasUsuarios.js";
import rotasDepartamentos from "./src/routes/rotasDepartamentos.js";
import rotasOrdemServico from "./src/routes/rotasOrdemServico.js";

import swaggerUi from "swagger-ui-express";
import swaggerDocumentacao from "./config/swagger.js";

const app = express();

app.use(express.json());
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocumentacao));
app.use("/", rotasUsuarios);
app.use("/", rotasDepartamentos);
app.use("/", rotasOrdemServico);

app.get("/", async (req, res) => {
    await testarConexao();
    // res.status(200).send("API funcionando!");
    res.redirect("/swagger");
});

app.listen(3000, () => {
    console.log(`Servidor rodando na porta http://localhost:3000`);
});
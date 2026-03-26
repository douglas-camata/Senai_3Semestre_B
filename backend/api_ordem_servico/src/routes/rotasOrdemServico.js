import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get("/ordem_servicos", async (req, res) => {
    try {
        const query = `SELECT * FROM ordem_servicos order by id_ordem`;
        const resultado = await BD.query(query);
        res.status(200).json(resultado.rows);
    } catch (error) {
        console.error("Erro ao buscar ordem de serviços:", error);
        res.status(500).json({ error: "Erro ao buscar ordem de serviços" });
    }
});

export default router;
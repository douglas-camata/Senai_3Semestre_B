import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get("/departamentos", async (req, res) => {
    try {
        const query = `SELECT * FROM departamentos order by id_departamento`;
        const resultado = await BD.query(query);
        res.status(200).json(resultado.rows);
    } catch (error) {
        console.error("Erro ao buscar departamentos:", error);
        res.status(500).json({ error: "Erro ao buscar departamentos" });
    }
});

export default router;
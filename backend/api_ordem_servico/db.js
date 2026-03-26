import { Pool } from "pg";

export const BD = new Pool({
    user: "postgres",
    host: "localhost",
    database: "ordem_servico",
    password: "admin",
    port: 5432
});
// export const BD = new Pool({
//     user: "postgres",
//     host: "db.whymvzhjckjsmytbwiwb.supabase.co",
//     database: "postgres",
//     password: "bancodedadossenai",
//     port: 5432
// });

export const testarConexao = async () => {
    try {
        await BD.connect();
        console.log("Conexão estabelecida com sucesso!");
    } catch (error) {
        console.error("Erro ao conectar ao banco de dados:", error);
    }
};

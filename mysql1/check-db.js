const pool = require("./db");

async function main() {
    try {
        const [rows] = await pool.query("SELECT NOW() AS currentTime");
        console.log("MySQL 연결 성공:", rows[0].currentTime);
    } catch (error) {
        console.error("MySQL 연결 실패:", error.message);
    } finally {
        await pool.end();
    }
}

main();
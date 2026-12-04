const pool = require("./db");

async function readData() {
    try {
        const [rows] = await pool.execute(
        `SELECT node_id, title, content, date
        FROM node1
        WHERE node_id = ?`, // ORDER BY node_id DESC`(전체)
        [3]
        );

        console.log("조회된 데이터:");
        console.table(rows);
    } catch (error) {
        console.error("데이터 조회 실패:", error.message);
    } finally {
        await pool.end();
    }
}

readData();
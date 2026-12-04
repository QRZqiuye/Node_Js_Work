const pool = require("./db");

async function deleteData() {
    try {
    const [result] = await pool.execute(
        `DELETE FROM node1
        WHERE node_id = ?`,
        [3]
    );

    if (result.affectedRows === 0) {
        console.log("해당 node_id의 행을 찾지 못했습니다.");
    } else {
        console.log("삭제된 행 수:", result.affectedRows);
    }
    } catch (error) {
    console.error("삭제 실패:", error.message);
    } finally {
    await pool.end();
    }
}

deleteData();
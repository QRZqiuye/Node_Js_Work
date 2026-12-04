const pool = require("./db");

async function updateData() {
    try {
    const [result] = await pool.execute(
        `UPDATE node1
        SET title = ?, content = ?
        WHERE node_id = ?`,
        ["수정된 제목", "수정된 내용", 3]
    );

    if (result.affectedRows === 0) {
        console.log("해당 node_id의 행을 찾지 못했습니다.");
    } else {
        console.log("수정된 행 수:", result.affectedRows);
    }
    } catch (error) {
    console.error("수정 실패:", error.message);
    } finally {
    await pool.end();
    }
}

updateData();
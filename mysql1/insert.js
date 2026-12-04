const pool = require("./db");

async function addPost(title, content, date) {
    const [result] = await pool.execute(
        `INSERT INTO node1 (title, content, date) VALUES (?, ?, ?)`,
        [title, content, date]
    );

    console.log("저장 완료, node_id:", result.insertId);
}

addPost("세 번째 제목", "본문 내용입니다.", new Date())
    .catch(console.error);
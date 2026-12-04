const express = require("express");
const path = require("path");
require("dotenv").config();

const mysql = require("mysql2/promise");
const app = express();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
    try {
    const [notes] = await pool.execute(
        "SELECT node_id, content FROM node1 ORDER BY node_id DESC"
    );

    res.render("index", { notes });
    } catch (error) {
    console.error("메모 조회 실패:", error.message);
    res.status(500).send("메모를 불러오는 데 실패했습니다.");
    }
});

app.post("/notes", async (req, res) => {
    try {
    const { content } = req.body;

    await pool.execute(
        "INSERT INTO node1 (content) VALUES (?)",
        [content]
    );

    res.redirect("/");
    } catch (error) {
    console.error("메모 저장 실패:", error.message);
    res.status(500).send("메모 저장에 실패했습니다.");
    }
});

app.post("/notes/:id/delete", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
        return res.status(400).send("잘못된 메모 번호입니다.");
        }

        await pool.execute(
        "DELETE FROM node1 WHERE node_id = ?",
        [id]
        );

        res.redirect("/");
    } catch (error) {
        console.error("메모 삭제 실패:", error.message);
        res.status(500).send("메모 삭제에 실패했습니다.");
    }
});

app.listen(3000, () => {
    console.log("서버: http://localhost:3000");
});
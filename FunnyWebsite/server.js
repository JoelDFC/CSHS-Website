console.log("server initialized");

// SQLITE
const Database = require("better-sqlite3");
const db = new Database("users.db");
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL
    )
`);

// EXPRESS
const path = require("path");
const express = require("express");
const { createServer } = require("http");
const app = express();
const httpServer = createServer(app);

app.use("/static", express.static("assets"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/joel", (req, res) => {
    res.sendFile(path.join(__dirname, "joel.html"));
});
app.get("/cad", (req, res) => {
    res.sendFile(path.join(__dirname, "cad.html"));
});
app.get("/walk", (req, res) => {
    res.sendFile(path.join(__dirname, "walk.html"));
});
app.get("/math", (req, res) => {
    res.sendFile(path.join(__dirname, "math.html"));
});
app.get("/tag", (req, res) => {
    res.sendFile(path.join(__dirname, "tag.html"));
});
app.get("/rickrollinationisms", (req, res) => {
    res.sendFile(path.join(__dirname, "rick.html"));
});
httpServer.listen(6767);
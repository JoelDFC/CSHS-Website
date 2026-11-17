console.log("server initialized");

const path = require("path");
const express = require("express");
const { createServer } = require("http");

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    maxDisconnectionDuration: 60 * 1000,
});

app.use("/static", express.static("assets"))
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

httpServer.listen(6767);
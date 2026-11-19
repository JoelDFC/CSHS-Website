console.log("server initialized");

// SQLITE
const Database = require("better-sqlite3");
const db = new Database("users.db");
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    hash TEXT NOT NULL,
    rickrolls INTEGER
    )
`);

// ARGON2
const argon2 = require("argon2");
hashSettings = 
{
    type: argon2.argon2id, // best type
    memoryCost: 1024, // # of kB
    timeCost: 3, // # of iterations
    parallelism: 1 // threads
}
async function hash(password) // string input & output
{
    return await argon2.hash(password, hashSettings);
}
async function verify(hash, password) // string inputs, returns boolean (true = match)
{
    return await argon2.verify(hash, password);
}

function addUser(username, hash) // returns json with accepted (boolean) and id (int)
{
    console.log(hash);
    let selection = db.prepare(`
        SELECT *
        FROM users
        WHERE username LIKE ?
        `);
    result = selection.get(username);
    console.log("matching usernames: " + result);
    if (result === undefined)
    {
        let insertion = db.prepare(`
            INSERT INTO users (username, hash, rickrolls)
            VALUES (?, ?, 0)
            `);
        insertion.run(username, hash);
        console.log("login accepted");
        let idSelection = db.prepare(`
            SELECT *
            FROM users
            WHERE username = ?
            `); // SERVER SENDS UN INSTEAD OF ID
        let user = idSelection.get(username);
        console.log("username: " + username);
        console.log("user object: " + user);
        console.log("user object.username: " + user.username);
        console.log("user object.id: " + user.id);
        
        return {
            accepted: true,
            username: user.username,
            id: user.id
        }
    } else {
        //TODO verify password hash
        console.log("login rejected");
        return {
            accepted: false,
        }
    }
}



// EXPRESS
const path = require("path");
const express = require("express");
const { createServer } = require("http");
const app = express();
app.use(express.json());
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

app.post("/submit", async (req, res) => {
    console.log(req.body);
    hashed = await hash(req.body.password);
    addUserJSON = addUser(req.body.username, hashed); // hash needs to happen within addUser (may need to adjust async headers)

    res.send({
        accepted: addUserJSON.accepted,
        id: addUserJSON.id,
        username: addUserJSON.username
    });
});
httpServer.listen(6767);
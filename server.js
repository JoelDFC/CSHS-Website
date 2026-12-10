console.log("server initialized");

// EXPRESS
const path = require("path");
const express = require("express");
const { createServer } = require("http");
const app = express();
app.use(express.json());
const httpServer = createServer(app);

app.use("./assets", express.static("assets"));
console.log("express initialized");

// SQLITE
const Database = require("better-sqlite3");
console.log("sqlite imported");
const db = new Database("users.db");
console.log("database created");
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    hash TEXT NOT NULL,
    rickrolls INTEGER
    )
`);
console.log("sqlite initialized");

// ARGON2
const argon2 = require("argon2");
hashSettings = 
{
    type: argon2.argon2id, // best type
    memoryCost: 1024, // # of kB
    timeCost: 3, // # of iterations
    parallelism: 1 // threads
}
console.log("argon2 initialized");
async function hash(password) // string input & output
{
    return await argon2.hash(password, hashSettings);
}
// stored hash, submitted password
async function verify(hash, password) // string inputs, returns boolean (true = match)
{
    return await argon2.verify(hash, password);
}

async function login(username, password) // returns json with accepted (boolean), username (str), and id (int)
{
    let selection = db.prepare(`
        SELECT *
        FROM users
        WHERE username LIKE ?
        `);
    result = selection.get(username);
    console.log("matching usernames: " + result);
    if (result === undefined)
    {
        //create new user
        let insertion = db.prepare(`
            INSERT INTO users (username, hash, rickrolls)
            VALUES (?, ?, 0)
            `);
        insertion.run(username, await hash(password));
        password = "";
        console.log("login accepted - user created");
        let idSelection = db.prepare(`
            SELECT *
            FROM users
            WHERE username = ?
            `);
        let user = idSelection.get(username);
        return {
            accepted: 1,
            username: user.username,
            id: user.id
        };
    } else {
        //verify password hash
        let idSelection = db.prepare(`
            SELECT *
            FROM users
            WHERE username = ?
            `);
        let user = idSelection.get(username);
        console.log("stored hash: " + user.hash);
        if (await verify(user.hash, password)){
            console.log("login accepted - user exists");
            password = "";
            return {
                accepted: 1,
                username: username,
                id: user.id
            };
        } else {
            //incorrect password
            console.log("login rejected");
            password = "";
            return {
                accepted: 0
            };
        }
    }
}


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
app.get("/get-pushed", (req, res) => {
    res.sendFile(path.join(__dirname, "rickroll.html"));
});

app.post("/submit", async (req, res) => {
    loginJSON = await login(req.body.username, req.body.password);
    res.json({
        accepted: loginJSON.accepted,
        id: loginJSON.id,
        username: loginJSON.username
    });
});
app.post("/rolled", (req, res) => {
    let id = req.body.id;
    let action = db.prepare(`
        UPDATE users
        SET rickrolls = rickrolls + 1
        WHERE id = ?
        `);
    action.run(id);
    let selection = db.prepare(`
        SELECT * FROM users
        WHERE id = ?
        `);
    let user = selection.get(id);
    let username = user.username;
    console.log(username + " got a rickroll");
        res.json({
            username: username
        });
});
app.get("/leaderboard", (req, res) => {
    let selection = db.prepare(`
        SELECT * FROM users
        WHERE rickrolls > 0
        `);
    let users = selection.all();
    console.log("users: " + users);
    console.log("type of users: " + typeof(users));
    res.json(users);
});
httpServer.listen(6767);
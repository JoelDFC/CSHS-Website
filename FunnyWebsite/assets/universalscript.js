// SQLITE
const sqlite = require("better-sqlite3");
const db = new Database("users.db");
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL
    )
`);

// ARGON2
const argon2 = require("argon2");
hashSettings = {
    type: argon2.argon2id, // best type
    memoryCost: 1024, // # of kB
    timeCost: 3, // # of iterations
    parallelism: 1 // threads
}
function hash(password) // string
{
    return argon2.hash(password, hashSettings);
}
function verify(hash, password) // boolean (true = match)
{
    return argon2.verify(hash, password);
}

// NAV BUTTONS
const homebutton = document.getElementById('home-button');
homebutton.addEventListener('click', () => {
    window.location.assign("/");
});

const joelbutton = document.getElementById('joel-button');
joelbutton.addEventListener('click', () => {
    window.location.assign("/joel");
});

const cadbutton = document.getElementById('cad-button');
cadbutton.addEventListener('click', () => {
    window.location.assign("/cad");
});

const walkbutton = document.getElementById('walk-button');
walkbutton.addEventListener('click', () => {
    window.location.assign("/walk");
});

const mathbutton = document.getElementById('math-button');
mathbutton.addEventListener('click', () => {
    window.location.assign("/math");
});

const tagbutton = document.getElementById('tag-button');
tagbutton.addEventListener('click', () => {
    window.location.assign("/tag");
});
const sqlite = require("better-sqlite3")("users.db");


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
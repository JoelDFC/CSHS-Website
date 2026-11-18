// LOAD HTML FILE
function loadFile(file, element) // string file path, string element id (return shouldnt be used, exists for blocking)
{
    return fetch(file).then(rawfile => rawfile.text()).then(text => document.getElementById(element).innerHTML = text);
}

loadFile("/static/universaltop.html", 'top-placeholder').then(() => 
{
    // the elements don't exist until file is loaded
    // so these lines must go in the .then()
    
    // Submit signin button
    const submitsignin = document.getElementById('submit-signin');
    submitsignin.addEventListener('click', () => {
        username = document.getElementById('username-input').value;
        passwordstr = document.getElementById('password-input').value;
        hashstr = hash(passwordstr);
        console.log(username);
        console.log(passwordstr);
        console.log(hashstr);

        // if server accepts
        document.getElementById('signed-in').classList.remove("hidden");
        document.getElementById('sign-in').classList.add("hidden");
    });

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
});

// ARGON2
// FIX: import using request rather than require because require is for node
/*
const argon2 = require("argon2");
hashSettings = 
{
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
*/




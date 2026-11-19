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
        document.getElementById('submit-loading').classList.remove("hidden");
        document.getElementById('username-taken').classList.add("hidden");
        usernamestr = document.getElementById('username-input').value;
        passwordstr = document.getElementById('password-input').value;
        let json = {
            username: usernamestr,
            password: passwordstr
        }
        fetch("/submit", {
            method: "POST", 
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(json)
        }).then(rawresponse => rawresponse.json()).then(response => {
            console.log(response);
            if (response.accepted)
            {
                document.getElementById('signed-in').classList.remove("hidden");
                document.getElementById('sign-in').classList.add("hidden");
                document.getElementById('signed-in-message').innerText += usernamestr;
            } else {
                console.log("login not accepted");
                document.getElementById('username-taken').classList.remove("hidden");
            }
        });
        document.getElementById('submit-loading').classList.add("hidden");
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
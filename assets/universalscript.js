// LOAD HTML FILE
function loadFile(file, element) // string file path, string element id (return shouldnt be used, exists for blocking)
{
    return fetch(file).then(rawfile => rawfile.text()).then(text => document.getElementById(element).innerHTML = text);
}

// COOKIES
// session cookie goes away when browser closes
function addSessionCookie(name, value)
{
    document.cookie = name + "=" + value;
}
// persistent cookie goes away when time expires
function addPersistentCookie(name, value, days)
{
    let date = new Date();
    date.setTime(date.getTime() + (days*1000*60*60*24)); // milliseconds to days
    document.cookie = name + "=" + value + ";" + "expires=" + date.toUTCString() + ";path=/";
}
function getCookieValue(name)
{
    let cookieList = decodeURIComponent(document.cookie);
    let cookieArray = cookieList.split(";");
    // console.log("cookie array: " + cookieArray);
    for (let i = 0; i < cookieArray.length; i++)
    {
        let cookie = cookieArray[i];
        let index = cookie.indexOf(name);
        if (index >= 0)
        {
            return cookie.substring(name.length + index + 1);
        }
    }
    return null;
}
function deleteCookie(name)
{
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}



loadFile("./assets/universaltop.html", 'top-placeholder').then(() => 
{
    // stuff that happens after the page is fully loaded

    // check signin cookie
    let cookieVal = getCookieValue("username"); // cookie list has id but this is undefined
    console.log("cookie username: " + cookieVal);
    if (cookieVal != undefined){
        document.getElementById('sign-in').classList.add("hidden");
        document.getElementById('signed-in').classList.remove("hidden");
        document.getElementById('signed-in-message').innerText += " " + cookieVal;
    }

    // Submit signin button
    const submitsignin = document.getElementById('submit-signin');
    submitsignin.addEventListener('click', () => 
        {
        document.getElementById('submit-loading').classList.remove("hidden");
        document.getElementById('login-failed').classList.add("hidden");
        usernamestr = document.getElementById('username-input').value;
        passwordstr = document.getElementById('password-input').value;
        let json = {
            username: usernamestr,
            password: passwordstr
        }
        passwordstr = ""; // immediately stop storing after used
        fetch("/submit", {
            method: "POST", 
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(json)
        }).then(rawresponse => {console.log("raw response: " + rawresponse); return rawresponse.json()}).then(response =>
        {
            json = {}; // once again
            console.log("response json: " + JSON.stringify(response));
            console.log(typeof(response));
            console.log("accepted: " + response.accepted);
            console.log("username: " + response.username);
            console.log("id: " + response.id);
            if (response.accepted)
            {
                document.getElementById('signed-in').classList.remove("hidden");
                document.getElementById('sign-in').classList.add("hidden");
                document.getElementById('signed-in-message').innerText = "Signed in as: " + usernamestr;
                addSessionCookie("username", response.username);
                addSessionCookie("id", response.id);
                console.log("cookie username: " + getCookieValue("username"));
            } else {
                document.getElementById('login-failed').classList.remove("hidden"); 
            }
        });
        document.getElementById('submit-loading').classList.add("hidden");
    });

    // SIGN OUT BUTTON
    const signoutbutton = document.getElementById("sign-out-button");
    signoutbutton.addEventListener('click', () => {
        document.getElementById('sign-in').classList.remove("hidden");
        document.getElementById('signed-in').classList.add("hidden");
        //deleteCookie("username");
        //deleteCookie("id");
    });

    function getpath(){
    let pages = window.location.pathname.split("/");
    pages.pop()
    return pages.join("/");
    }
    function mergepath(end){
        let pages = window.location.pathname.split("/");
        pages[pages.length - 1] = end;
        return pages.join("/");
    }
    // NAV BUTTONS for top bar
    function assignButtonToPage(id, page)
    {
        let button = document.getElementById(id);
        button.addEventListener('click', () => {
            window.location.assign(mergepath(page));
        });
    }
    assignButtonToPage('home-button', "");
    assignButtonToPage('joel-button', "joel");
    assignButtonToPage('cad-button', "cad");
    assignButtonToPage('walk-button', "walk");
    assignButtonToPage('math-button', "math");
    assignButtonToPage('tag-button', "tag");

    // LOGO CLICKING AND SCRAMBLING
    const jumpchance = 0.01;
    logo = document.getElementById("logo");
    function randomizeLogo(){
        if (Math.random() < jumpchance){
            logo.src = "./assets/logos/JUMP.png";
            setTimeout(randomizeLogo, 1000);
        } else {
            logo.src = "./assets/logos/CSHSlogo" + Math.floor(Math.random()*12 + 1) + ".png"
        }
    }
    logo.addEventListener('click', () => {
        randomizeLogo();
    });
    setInterval(randomizeLogo, 15000);
});
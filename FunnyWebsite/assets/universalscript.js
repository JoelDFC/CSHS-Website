// LOAD HTML FILE
function loadFile(file, element) // string file path, string element id (return shouldnt be used, exists for blocking)
{
    return fetch(file).then(rawfile => rawfile.text()).then(text => document.getElementById(element).innerHTML = text);
}

// COOKIES
// persistent cookie goes away when browser closes
function addPersistentCookie(name, value)
{
    document.cookie = name + "=" + value;
}
// session cookie goes away when time expires
function addSessionCookie(name, value, days)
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
loadFile("/static/universaltop.html", 'top-placeholder').then(() => 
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
        fetch("/submit", {
            method: "POST", 
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(json)
        }).then(rawresponse => rawresponse.json()).then(response => 
        {
            console.log("response: " + response);
            console.log("accepted: " + response.accepted);
            if (response.accepted)
            {
                console.log("username: " + response.username);
                console.log("id: " + response.id);
                document.getElementById('signed-in').classList.remove("hidden");
                document.getElementById('sign-in').classList.add("hidden");
                document.getElementById('signed-in-message').innerText += " " + usernamestr;
                addPersistentCookie("username", response.username);
                addPersistentCookie("id", response.id);
                console.log("cookie username: " + getCookieValue("username"));
            } else {
                document.getElementById('login-failed').classList.remove("hidden"); 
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

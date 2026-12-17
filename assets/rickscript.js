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
const linkbutton = document.getElementById('link-button');
linkbutton.addEventListener('click', () => 
{
    let id = getCookieValue("id");
    if (id == undefined){
        document.getElementById('copied-message').classList.add("hidden");
        document.getElementById('not-signed-in').classList.remove("hidden");
    } else {
        navigator.clipboard.writeText(window.location.origin + "/get-pushed?id=" + id);
        document.getElementById('copied-message').classList.remove("hidden");
        document.getElementById('not-signed-in').classList.add("hidden");
    }
});

// array of objects {user, score}
function fillTable(data){
    table = document.getElementById('leaderboard');
    for (let i = 0; i < data.length; i++){
        let dataObject = data[i];
        let newRow = table.insertRow(-1);
        newRow.insertCell().innerText = dataObject.username;
        newRow.insertCell().innerText = dataObject.rickrolls;
    }
}

fetch(mergepath("leaderboard")).then(rawresponse => rawresponse.json()).then(response => {
    console.log(response);
    console.log(typeof(response));
    fillTable(response);
});
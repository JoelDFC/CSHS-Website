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



// unmute video if user clicks on the page
document.body.addEventListener('click', () => {
    document.getElementById('video').muted = false;
});
const url = window.location.href;
let index = url.indexOf("?id=");
if (index < 0){
    window.close();
}
const id = url.substring(index + 4);
const json = {
    id: id
};
if (getCookieValue("id") != id){
    fetch(mergepath("rolled"), {
        method: "POST", 
        headers: {"Content-Type": "application/json"}, 
        body: JSON.stringify(json)
    }).then(rawresponse => rawresponse.json()).then(response => {
        document.getElementById('message').innerText += " " + response.username;
    });
}
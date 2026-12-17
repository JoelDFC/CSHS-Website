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



const funnybutton = document.getElementById('rick-roll');
funnybutton.addEventListener('click', () =>
{
    window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank', 'noopener,noreferrer');
});
function assignButtonToPage(id, page)
    {
        let button = document.getElementById(id);
        button.addEventListener('click', () => {
            pages = window.location.pathname.split("/");
            pages[pages.length - 1] = page;
            window.location.assign(pages.join("/"));
        });
    }
assignButtonToPage('rickroll-leaderboard', "rickrollinationisms");
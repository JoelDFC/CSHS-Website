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
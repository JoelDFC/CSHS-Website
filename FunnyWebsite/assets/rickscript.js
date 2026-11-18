const linkbutton = document.getElementById('link-button');
linkbutton.addEventListener('click', () => 
{
    navigator.clipboard.writeText("clipboard test");
    document.getElementById('copied-message').classList.remove("hidden");
});
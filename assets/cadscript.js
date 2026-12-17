function getCoords(canvas, event) {
    const brect = canvas.getBoundingClientRect();
    return [event.clientX - brect.left, event.clientY - brect.top];
}
const rsize = 10;
const canvas = document.getElementById('canvas');
const con = canvas.getContext("2d");
canvas.addEventListener("click", (event) => {
    const coords = getCoords(canvas, event);
    con.fillRect(coords[0] - rsize/2, coords[1] - rsize/2, rsize, rsize);
    console.log("clicked " + coords);
});
const gallery = document.getElementById('desmos-gallery');
const links = document.getElementById('links');
const canvasgame = document.getElementById('canvas-game');

document.getElementById('desmos-button').addEventListener("click", () => {
    gallery.classList.remove("hidden");
    links.classList.add("hidden");
    canvasgame.classList.add("hidden");
});
document.getElementById('links-button').addEventListener("click", () => {
    gallery.classList.add("hidden");
    links.classList.remove("hidden");
    canvasgame.classList.add("hidden");
});
document.getElementById('canvas-button').addEventListener("click", () => {
    gallery.classList.add("hidden");
    links.classList.add("hidden");
    canvasgame.classList.remove("hidden");
});
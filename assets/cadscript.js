function getCoords(canvas, event) {
    const brect = canvas.getBoundingClientRect();
    return (event.clientX - brect.left, event.clientY - brect.top);
}

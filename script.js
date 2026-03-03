function RGB(r, g, b) {
    this.red = r;
    this.green = g;
    this.blue = b;
    this.randomize = function() {
        this.red = Math.floor(Math.random() * 256);
        this.green = Math.floor(Math.random() * 256);
        this.blue = Math.floor(Math.random() * 256);
    }
    var bgcolours = "rgb(" + r + "," + g + "," + b + ")";
    document.body.style.backgroundColor = bgcolours;
}
function applyRandomRGB() {
    var c = new RGB(0,0,0);
    c.randomize();
    var color = "rgb(" + c.red + "," + c.green + "," + c.blue + ")";
    var sec = document.getElementById('htmlsection');
    if (sec) sec.textContent = color;
    document.body.style.backgroundColor = color;
}
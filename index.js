function popOver() {
    const img = document.createElement("img");
    img.src = "https://i.pinimg.com/originals/f6/6a/61/f66a61bfae837a3a357a920030e1eab5.gif";
    img.style.width = "100vw";
    img.style.height = "100vh";
    img.style.objectFit = "cover"; 
    img.style.position = "fixed";
    img.style.top = "0";
    img.style.left = "0";
    img.style.zIndex = "9999";
    var button = document.getElementById("button1");
    button.style.display = "none";
    document.body.appendChild(img);
}
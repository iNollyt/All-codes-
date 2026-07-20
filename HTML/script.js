// Fazendo a animação de troca de imagens//
let count = 1;
document.getElementById("button1").checked = true;

setInterval(function () {
    nextImage();
}, 4000);

function nextImage() {
    count++;

    if (count > 4) {
        count = 1;
    }

    document.getElementById("button" + count).checked = true;
}


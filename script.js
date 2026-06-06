const texto = `
Hola, solo quería decirte que lo siento mucho. Sé que te fallé y entiendo que estés molesta conmigo. Quiero que sepas que valoro mucho nuestra amistad y me duele haberte hecho sentir mal de alguna manera.
sabes que para mi no hay nadie que sea necesario pero tu no me puedes faltar lo sabes asi color carton te quiero y tu ami todo flaco
No espero que todo se arregle de inmediato, pero quería pedirte perdón de corazón. Espero que  puedas disculparme.
`;

let i = 0;

function escribir() {

    if (i < texto.length) {

        document.getElementById("poema").innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribir, 50);
    }
}

window.onload = function () {
    escribir();
}

function mostrarMensaje() {

    const mensaje = document.getElementById("mensajeFinal");

    mensaje.classList.add("mostrar");
}

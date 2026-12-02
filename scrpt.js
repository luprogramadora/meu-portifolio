const texto = "Desenvolvedora em formação";

const elemento = document.getElementById("digitacao");

let indice = 0;

elemento.textContent = "";

function digitar() {
    if (indice < texto.length) {
        elemento.textContent += texto.charAt(indice);

        indice++;

        setTimeout(digitar, 100);
    }
}

digitar();
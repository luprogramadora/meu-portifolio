document.addEventListener("DOMContentLoaded", () => {

    const reduzirMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // EFEITO MÁQUINA DE ESCREVER

    const elemento = document.getElementById("digitacao");

    if (elemento && !reduzirMovimento) {

        const texto = "Desenvolvedora Web em formação";
        let indice = 0;

        elemento.textContent = "";

        function digitar() {

            if (indice < texto.length) {
                elemento.textContent += texto.charAt(indice);
                indice++;
                setTimeout(digitar, 80);
            }

        }

        digitar();

    }

    // ANIMAÇÕES AO ROLAR A PÁGINA

    const elementos = document.querySelectorAll(
        "#sobre, .habilidade-card, .projeto, .contato-card"
    );

    if (!reduzirMovimento && "IntersectionObserver" in window) {

        const observador = new IntersectionObserver(
            (entradas) => {

                entradas.forEach(entrada => {

                    if (entrada.isIntersecting) {
                        entrada.target.classList.add("visivel");
                        observador.unobserve(entrada.target);
                    }

                });

            }, { threshold: 0.1 }
        );

        elementos.forEach(item => {
            item.classList.add("revelar");
            observador.observe(item);
        });

    }

    // BOTÃO VOLTAR AO TOPO

    const botaoTopo = document.getElementById("voltar-topo");

    if (botaoTopo) {

        function atualizarBotao() {
            botaoTopo.classList.toggle(
                "mostrar", window.scrollY > 300
            );
        }

        window.addEventListener("scroll", atualizarBotao);

        atualizarBotao();

        botaoTopo.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: reduzirMovimento ? "instant" : "smooth"
            });

        });

    }

});

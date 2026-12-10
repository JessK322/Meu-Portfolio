const botoesProjeto = document.querySelectorAll(".ver-projeto");

const modal = document.getElementById("modalProjeto");

const fecharModal = document.getElementById("fecharModal");

const galeriaModal = document.getElementById("galeriaModal");

const tituloModal = document.getElementById("tituloModal");

botoesProjeto.forEach((botao) => {

    botao.addEventListener("click", () => {

        const idProjeto = botao.dataset.project;

        const projeto = document.getElementById(idProjeto);

        const nomeProjeto = botao.closest(".projeto")
            .querySelector("h3").textContent;

        tituloModal.textContent = nomeProjeto;

        galeriaModal.innerHTML = "";

        const imagens = projeto.querySelectorAll("img");

        imagens.forEach((imagem) => {

            const novaImagem = document.createElement("img");

            novaImagem.src = imagem.src;

            novaImagem.alt = imagem.alt;

            galeriaModal.appendChild(novaImagem);

        });

        modal.classList.add("aberto");

        document.body.style.overflow = "hidden";

    });

});

fecharModal.addEventListener("click", () => {

    modal.classList.remove("aberto");

    document.body.style.overflow = "";

});

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {

        modal.classList.remove("aberto");

        document.body.style.overflow = "";

    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        modal.classList.remove("aberto");

        document.body.style.overflow = "";

    }

});

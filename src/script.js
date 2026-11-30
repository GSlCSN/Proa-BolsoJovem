const links = document.querySelectorAll(".navlinks a, .usuario, .atalho-icone a");
const telas = document.querySelectorAll(".tela");

links.forEach(function (link) {
    link.addEventListener("click", function (evento) {
        evento.preventDefault();

        const idDaTela = link.getAttribute("href").replace("#", "");

        telas.forEach( function (tela) {
            tela.classList.remove("ativa");
        });

        document.getElementById(idDaTela).classList.add("ativa");

        links.forEach( function (linkcss) {
            linkcss.classList.remove("ativa");
        });

        link.classList.add("ativa");
    })
})

const linksAcesso = document.querySelectorAll(".trocar-acesso");
const telasAcesso = document.querySelectorAll(".tela-acesso");

linksAcesso.forEach(function (linkacesso) {
    linkacesso.addEventListener("click", function (evento) {
        evento.preventDefault();

        const idDaTela = linkacesso.getAttribute("href").replace("#", "");

        telasAcesso.forEach(function (tela) {
            tela.classList.remove("ativa");
        });

        document.getElementById(idDaTela).classList.add("ativa");
    });
});

const botoesVerSenha = document.querySelectorAll(".ver-senha");

botoesVerSenha.forEach(function (botao) {
    
    botao.addEventListener("click", function () {
        
        const input = botao.parentElement.querySelector("input");

        const imagem = botao.querySelector("img");

        if (input.type === "password") {
            input.type = "text";
            imagem.src = "./img/olho_aberto.svg";
        } else {
            input.type = "password";
            imagem.src = "./img/olho_fechado.svg";
        };

    });
});

const formCadastro = document.getElementById("form-cadastro");
const erroCadastro = document.getElementById("erro-cadastro");

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();  

    const nome = document.getElementById("cadastro-nome").value;
    const email = document.getElementById("cadastro-perfil").value;
    const senha = document.getElementById("cadastro-senha").value;
    const confirmacao = document.getElementById("cadastro-senha-confirmacao").value;

    if (senha !== confirmacao) {
        erroCadastro.textContent = "As senhas não são iguais.";
        return; 
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push({ nome: nome, email: email, senha: senha });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Conta criada! Agora faça o login.");
    document.getElementById("cadastro").classList.remove("ativa");
    document.getElementById("login").classList.add("ativa");
});
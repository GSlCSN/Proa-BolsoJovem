const links = document.querySelectorAll(".navlinks a, .usuario, .atalho-icone a, .selo-plano");
const telas = document.querySelectorAll(".tela");
const acesso = document.querySelector(".acesso");

function abrirTela(id) {
    const tela = document.getElementById(id);
    if (!tela) return;
    telas.forEach((item) => item.classList.toggle("ativa", item === tela));
    links.forEach((link) => link.classList.toggle("ativa", link.hash === `#${id}`));
}

links.forEach((link) => link.addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirTela(link.hash.slice(1));
}));

document.querySelectorAll(".trocar-acesso").forEach((link) => {
    link.addEventListener("click", (evento) => {
        evento.preventDefault();
        document.querySelectorAll(".tela-acesso").forEach((tela) => {
            tela.classList.toggle("ativa", tela.id === link.hash.slice(1));
        });
    });
});

document.querySelectorAll(".ver-senha").forEach((botao) => {
    botao.addEventListener("click", () => {
        const input = botao.parentElement.querySelector("input");
        const imagem = botao.querySelector("img");
        const mostrar = input.type === "password";
        input.type = mostrar ? "text" : "password";
        imagem.src = mostrar ? "./img/Login-Cadastro/olho_aberto.svg" : "./img/Login-Cadastro/olho_fechado.svg";
        imagem.alt = mostrar ? "Ocultar senha" : "Mostrar senha";
        botao.setAttribute("aria-label", imagem.alt);
    });
});

function lerUsuarios() {
    try {
        const dados = JSON.parse(localStorage.getItem("usuarios") || "[]");
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function entrar(usuario) {
    localStorage.setItem("usuarioAtual", JSON.stringify({ nome: usuario.nome, email: usuario.email }));
    document.body.classList.remove("deslogado");
    document.querySelector(".topo h1").textContent = `Olá, ${usuario.nome}!`;
    document.querySelector(".usuario span").textContent = usuario.nome;
    abrirTela("inicio");
}

const formCadastro = document.getElementById("form-cadastro");
formCadastro?.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nome = document.getElementById("cadastro-nome").value.trim();
    const email = document.getElementById("cadastro-perfil").value.trim().toLowerCase();
    const senha = document.getElementById("cadastro-senha").value;
    const confirmacao = document.getElementById("cadastro-senha-confirmacao").value;
    const erro = document.getElementById("erro-cadastro");

    if (senha !== confirmacao) {
        erro.textContent = "As senhas não são iguais.";
        return;
    }
    const usuarios = lerUsuarios();
    if (usuarios.some((usuario) => usuario.email === email)) {
        erro.textContent = "Já existe uma conta com esse e-mail.";
        return;
    }
    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    erro.textContent = "";
    document.getElementById("login-perfil").value = email;
    document.querySelector('.trocar-acesso[href="#login"]').click();
    document.getElementById("erro-login").textContent = "Conta criada. Entre com seu e-mail e senha.";
});

const formLogin = document.getElementById("form-login");
formLogin?.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const email = document.getElementById("login-perfil").value.trim().toLowerCase();
    const senha = document.getElementById("login-senha").value;
    const erro = document.getElementById("erro-login");
    const usuario = lerUsuarios().find((item) => item.email === email && item.senha === senha);
    if (!usuario) {
        erro.textContent = "E-mail ou senha incorretos.";
        return;
    }
    erro.textContent = "";
    entrar(usuario);
});

document.querySelector(".conta button:last-child")?.addEventListener("click", () => {
    localStorage.removeItem("usuarioAtual");
    document.body.classList.add("deslogado");
    document.querySelectorAll(".tela-acesso").forEach((tela) => tela.classList.toggle("ativa", tela.id === "login"));
});

const botaoSaldo = document.querySelector(".saldo-valor button");
botaoSaldo?.addEventListener("click", () => {
    const valor = botaoSaldo.parentElement;
    const oculto = valor.dataset.oculto !== "false";
    valor.dataset.oculto = String(!oculto);
    valor.firstChild.textContent = oculto ? "R$ 1.250,00 " : "R$ ****,** ";
    botaoSaldo.querySelector("img").src = oculto ? "./img/Inicio/olho_aberto.svg" : "./img/Inicio/olho_fechado.svg";
});

try {
    const sessao = JSON.parse(localStorage.getItem("usuarioAtual") || "null");
    if (sessao?.nome) entrar(sessao);
} catch {
    localStorage.removeItem("usuarioAtual");
}


//  ======= GASTOS  =======
// Pega o campo pelo ID
  const campoCategoria = document.getElementById("categoria");

  const listaCategorias = document.getElementById("lista-categorias");

  //Compara cada opção com o valor digitado
  function verificarOpcao(opcao) {
    const valorDigitado = campoCategoria.value.trim();//tirando espaços extras
    return opcao.value.toLowerCase() === valorDigitado.toLowerCase();//deixando em minusculo
  }

  function alterarCategoria() {
    const valorDigitado = campoCategoria.value.trim();
    if (!valorDigitado) return;
    // Verifica se já existe nas opções
    const jaExiste = Array.from(listaCategorias.options).some(verificarOpcao);
    // Se for um valor novo, cria uma nova
    if (!jaExiste) {
      const novaOpcao = document.createElement("option");
      novaOpcao.value = valorDigitado;
      listaCategorias.appendChild(novaOpcao);//adiciona a lista de opções
    }
  }

  // Submenu de Gastos
const linkFinancas = document.querySelector("#link-financas");
const submenuGastos = document.querySelector(".submenu-gastos");
const setaFinancas = document.querySelector(".seta");

linkFinancas.addEventListener("click", () => {
    submenuGastos.classList.toggle("aberto");
    setaFinancas.classList.toggle("girada");
});

// Abas da tela de Gastos
const botoesAbas = document.querySelectorAll(".abas2 button");
const conteudosAbas = document.querySelectorAll(".conteudo-aba");

botoesAbas.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesAbas.forEach((b) => b.classList.remove("ativa"));
        botao.classList.add("ativa");

        const alvo = botao.dataset.aba;
        conteudosAbas.forEach((bloco) => {
            bloco.hidden = bloco.id !== alvo;
        });
    });
});

// Adicionar gasto
const campoValor = document.querySelector("#valor");
const campoDetalhes = document.querySelector("#detalhes");
const botaoAdicionar = document.querySelector("#botao-adicionar");

function carregarGastos() {
    return JSON.parse(localStorage.getItem("gastos")) || [];
}

function salvarGastos(gastos) {
    localStorage.setItem("gastos", JSON.stringify(gastos));
}

botaoAdicionar.addEventListener("click", () => {
    const valor = Number(campoValor.value.replace(".", "").replace(",", "."));
    const categoria = campoCategoria.value.trim();
    const detalhes = campoDetalhes.value.trim();

    if (!valor || valor <= 0 || !categoria) {
        alert("Informe um valor válido e uma categoria.");
        return;
    }

    const gasto = {
        id: Date.now(),
        valor: valor,
        categoria: categoria,
        detalhes: detalhes,
        data: new Date().toISOString(),
    };

    const gastos = carregarGastos();
    gastos.push(gasto);
    salvarGastos(gastos);
    renderizarGastos();

    campoValor.value = "";
    campoCategoria.value = "";
    campoDetalhes.value = "";

    console.log(gastos);

});

function formatarValor(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarGastos() {
    const gastos = carregarGastos();
    const todos = document.querySelector("#todos-gastos");
    const recentes = document.querySelector(".gastos-recentes .gasto");

    if (gastos.length === 0) {
        todos.innerHTML = "<p>Nenhum gasto registrado ainda.</p>";
        recentes.innerHTML = "<p>Nenhum gasto recente.</p>";
        return;
    }

    const ordenados = [...gastos].reverse();

    todos.innerHTML = ordenados.map((gasto) => `
        <div class="item-gasto">
            <p>${formatarValor(gasto.valor)} em ${gasto.detalhes || gasto.categoria}</p>
            <small>${gasto.categoria} · ${new Date(gasto.data).toLocaleDateString("pt-BR")}</small>
            <button type="button" class="excluir-gasto" data-id="${gasto.id}">Excluir</button>
        </div>
    `).join("");

    recentes.innerHTML = ordenados.slice(0, 4).map((gasto) => `
        <p class="valor-gasto">${formatarValor(gasto.valor)} em ${(gasto.detalhes || gasto.categoria).toUpperCase()}</p>
    `).join("");
}

renderizarGastos();

// Excluir gasto
document.querySelector("#todos-gastos").addEventListener("click", (evento) => {
    const botao = evento.target.closest(".excluir-gasto");
    if (!botao) return;

    const id = Number(botao.dataset.id);
    const gastos = carregarGastos().filter((gasto) => gasto.id !== id);
    salvarGastos(gastos);
    renderizarGastos();
});
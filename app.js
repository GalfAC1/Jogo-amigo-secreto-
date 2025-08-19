// Array para armazenar os amigos
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
    // Capturar o valor do campo de entrada
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    // Validar se o campo não está vazio
    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }

    // Adicionar nome ao array
    amigos.push(nome);

    // Atualizar lista de amigos no HTML
    atualizarLista();

    // Limpar campo de entrada
    input.value = "";
}

// Função para atualizar a lista de amigos
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpar lista antes de recriar

    // Percorrer array e criar os <li>
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Função para sortear amigo
function sortearAmigo() {
    // Validar se existem amigos cadastrados
    if (amigos.length === 0) {
        alert("A lista de amigos está vazia! Adicione nomes antes de sortear.");
        return;
    }

    // Gerar índice aleatório
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    // Exibir resultado no HTML
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li> Amigo sorteado: <strong>${amigoSorteado}</strong></li>`;
}

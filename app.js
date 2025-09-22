//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

// Lista completa e de sorteados
let amigos = [];
let sorteados = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, insira um nome válido.");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Esse nome já foi adicionado.");
        input.value = "";
        input.focus();
        return;
    }

    amigos.push(nome);
    input.value = "";
    input.focus();
    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;

        // Botão remover
        const btn = document.createElement("button");
        btn.textContent = "x";
        btn.className = "remove-btn";
        btn.title = "Remover";
        btn.onclick = () => removerAmigo(amigo);

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

function removerAmigo(nome) {
    amigos = amigos.filter(a => a !== nome);
    sorteados = sorteados.filter(s => s !== nome); // caso já tenha sido sorteado
    atualizarLista();
}

function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    const restantes = amigos.filter(a => !sorteados.includes(a));

    if (restantes.length === 0) {
        alert("Todos os amigos já foram sorteados ou não há nomes.");
        return;
    }

    const indice = Math.floor(Math.random() * restantes.length);
    const amigoSorteado = restantes[indice];

    sorteados.push(amigoSorteado);

    const p = document.createElement("p");
    p.textContent = `Seu amigo secreto é: ${amigoSorteado}`;
    resultado.appendChild(p);
}

function resetarSorteio() {
    amigos = [];
    sorteados = [];
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML =
        "<p>Insira os nomes novamente para realizar novos sorteios.</p>";
}

// CARREGAR DADOS DO LOCALSTORAGE AO INICIAR
window.onload = () => {
    if (localStorage.getItem("tema") === "light") {
        document.body.classList.add("light");
    }

    ["quantidade", "de", "ate"].forEach(id => {
        document.getElementById(id).value =
            localStorage.getItem(id) || "";
    });

    let salvo = localStorage.getItem("resultado");
    if (salvo) {
        document.getElementById("resultado").innerHTML = salvo;
        alterarStatusBotao();
    }
};

// SALVAR AUTOMATICAMENTE OS CAMPOS
["quantidade", "de", "ate"].forEach(id => {
    document.getElementById(id).addEventListener("input", (e) => {
        localStorage.setItem(id, e.target.value);
    });
});

// SORTEAR
function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    if (de >= ate) {
        alert('ERRO! O Campo "Do número" deve ser menor que o campo "Até o número".');
        return;
    }
    if (quantidade > (ate - de + 1)) {
        alert('A quantidade não pode ser maior que o intervalo.');
        return;
    }

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++) {
        numero = obterNumeroAleatorio(de, ate);

        while (sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        }

        sorteados.push(numero);
    }

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados.join(", ")}</label>`;

    localStorage.setItem("resultado", resultado.innerHTML);

    resultado.classList.add("fade");
    setTimeout(() => resultado.classList.remove("fade"), 600);

    alterarStatusBotao();
}

function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ALTERNAR BOTÃO
function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');

    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

// REINICIAR
function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';

    document.getElementById('resultado').innerHTML =
        '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';

    ["quantidade", "de", "ate", "resultado"].forEach(item =>
        localStorage.removeItem(item)
    );

    alterarStatusBotao();
}

// BOTÃO DE TEMA
document.getElementById("toggle-tema").onclick = () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
        "tema",
        document.body.classList.contains("light") ? "light" : "dark"
    );
};

const tipo = document.getElementById("tipo");
const inputsDiv = document.getElementById("inputs");
const btn = document.getElementById("calcular");
const resultado = document.getElementById("resultado");
const livro = document.getElementById("livro");
const instrucoes = document.getElementById("instrucoes");


/* ---------- Instruções ---------- */
// Abrir e fechar instruções
livro.onclick = () => instrucoes.classList.toggle("ativo");
instrucoes.onclick = e => {
    if (e.target === instrucoes) instrucoes.classList.remove("ativo");
};

// PROPOSTA DE SOLUÇÃO NUMERO 1 - CLASSIFICAÇÃO DE TRIÂNGULOS
/* ---------- UI(interface do user) - interações e o que visualiza ---------- */
// Mostrar / esconder inputs, Abrir e fechar instruções, Limpar resultados, Mostrar mensagens
const campos = {
    "3L": ["Lado 1", "Lado 2", "Lado 3"],
    "2L1A": ["Lado 1", "Lado 2", "Ângulo"],
    "1L2A": ["Lado", "Ângulo 1", "Ângulo 2"],
    "3A": ["Ângulo 1", "Ângulo 2", "Ângulo 3"]
};

function mostrarInputs() {
    inputsDiv.innerHTML = "";
    resultado.textContent = "";
    btn.classList.add("hidden");

    if (!tipo.value) return;

    campos[tipo.value].forEach(label => {
        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.placeholder = label;
        inputsDiv.appendChild(input);
    });

    btn.classList.remove("hidden");
}


/* ---------- Lógica (o que o programa pensa) ---------- */
// Cálculos, Validações, Regras matemáticas, Decisões (if, switch)
const EPS = 0.001;

function lerValores() {
    return [...inputsDiv.querySelectorAll("input")]
        .map(i => Number(i.value))
        .filter(v => !isNaN(v));
}

function validarAngulos(angulos) {
    const soma = angulos.reduce((a,b) => a + b, 0);
    if (angulos.some(a => a <= 0 || a >= 180)) {
        return "Ângulo impossível.";
    }
    if (Math.abs(soma - 180) > EPS) {
        return "A soma dos ângulos deve ser 180°.";
    }
    return null;
}

function validarTriangulo(lados) {
    const [a,b,c] = lados;
    return a + b > c && a + c > b && b + c > a;
}

function classificarAngulos(angulos) {
    if (angulos.some(a => Math.abs(a - 90) < EPS)) return "Retângulo";
    if (angulos.some(a => a > 90)) return "Obtusângulo";
    return "Acutângulo";
}

function classificarLados(valores) {
    const unicos = new Set(valores.map(v => v.toFixed(3)));
    if (unicos.size === 1) return "Equilátero";
    if (unicos.size === 2) return "Isósceles";
    return "Escaleno";
}

function calcular() {
    const valores = lerValores();
    if (valores.length < 3 || valores.some(v => v <= 0)) {
        resultado.textContent = "Valores inválidos.";
        return;
    }

    let lados = [];
    let angulos = [];

    switch (tipo.value) {
        case "3L":
            lados = valores;
            if (!validarTriangulo(lados)) {
                resultado.textContent = "Os lados não formam um triângulo.";
                return;
            }
            break;

        case "3A":
            angulos = valores;
            break;

        case "1L2A":
            angulos = [valores[1], valores[2], 180 - valores[1] - valores[2]];
            lados = [valores[0]];
            break;

        case "2L1A":
            lados = [valores[0], valores[1]];
            angulos = [valores[2]];
            break;
    }

    if (angulos.length === 3) {
        const erro = validarAngulos(angulos);
        if (erro) {
            resultado.textContent = erro;
            return;
        }
    }

    const tipoAngulos = angulos.length === 3
        ? classificarAngulos(angulos)
        : "Indeterminado";

    const tipoLados = lados.length === 3
        ? classificarLados(lados)
        : angulos.length === 3
            ? classificarLados(angulos)
            : "Indeterminado";

    resultado.innerHTML = `
        Tipo quanto aos lados: <strong>${tipoLados}</strong><br>
        Tipo quanto aos ângulos: <strong>${tipoAngulos}</strong>
    `;
}


/* ---------- Eventos ---------- */
// ao clicar numa opção do select de tipo de cálculo, mostrar os inputs necessários
tipo.addEventListener("change", mostrarInputs);

// ao clicar no botão calcular, executar a função calcular
btn.addEventListener("click", calcular);




// -------- PROPOSTA DE SOLUÇÃO NUMERO 2 - CLASSIFICAÇÃO DE ANOS ---------

function modString(ano, divisor) {
    let resto = 0;

    for (let i = 0; i < ano.length; i++) {
        resto = (resto * 10 + (ano[i] - '0')) % divisor;
    }
    return resto;
}

// Ano bissexto
function isLeapYear(ano) {
    return (
        modString(ano, 400) === 0 ||
        (modString(ano, 4) === 0 && modString(ano, 100) !== 0)
    );
}

function processar() {
    const entrada = document.getElementById("entrada").value;

    // Divide por linhas, remove espaços e linhas vazias
    const anos = entrada
        .split(/\r?\n/) // quebra de linha compatível com Windows e Unix
        .map(linha => linha.trim())
        .filter(linha => linha !== "");

    let resultadoFinal = []; // Armazena o resultado de todos os anos

    for (let ano of anos) {
        let saidaAno = [];
        let leap = isLeapYear(ano);

        // Leap year
        if (leap) {
            saidaAno.push("This is leap year.");
        }

        // Huluculu (divisível por 15)
        if (modString(ano, 15) === 0) {
            saidaAno.push("This is huluculu festival year.");
        }

        // Bulukulu (bissexto e divisível por 55)
        if (leap && modString(ano, 55) === 0) {
            saidaAno.push("This is bulukulu festival year.");
        }

        // Ordinary year
        if (saidaAno.length === 0) {
            saidaAno.push("This is an ordinary year.");
        }

        // Junta as propriedades de um ano
        resultadoFinal.push(saidaAno.join("\n")); // Mantém as quebras de linha entre as mensagens de um mesmo ano
    }

    // Junta todos os anos com uma linha em branco entre eles
    document.getElementById("resultado").textContent =
        resultadoFinal.join("\n\n"); // Duas quebras de linha entre anos
}


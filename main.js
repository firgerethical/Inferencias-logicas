
// Evaluador de experiones
function evaluateExpression(negationOp, prop1Value, binaryOp, prop2Value) {
    let result = operators(prop1Value, prop2Value, binaryOp);
    if (negationOp === "¬") {
        return negate(result);
    }
    return result;
}
// Genera la tgabla de verdad y evalua la inferencia
function generateTable() {
    const letras = ['p', 'q', 'r', 's', 't'];
    const MAX_ROWS = 2 ** letras.length;
    const SELECTS = document.querySelectorAll("select");
    const datos = [];

    for (let i = 0; i < MAX_ROWS; i++) {
        const p = ((i >> 4) & 1) === 1;
        const q = ((i >> 3) & 1) === 1;
        const r = ((i >> 2) & 1) === 1;
        const s = ((i >> 1) & 1) === 1;
        const t = (i & 1) === 1;
        datos.push([p, q, r, s, t]);
    }
 /// Evaluacion de premisas y conclusion
    for (let i = 0; i < MAX_ROWS; i++) {
        try {
            const fila = datos[i];
            const p = fila[0], q = fila[1], r = fila[2], s = fila[3], t = fila[4];

            const prem1 = evaluateExpression(SELECTS[0].value, p, SELECTS[1].value, q);
            const prem2 = evaluateExpression(SELECTS[2].value, p, SELECTS[3].value, r);

            const prem3 = evaluateExpression(SELECTS[4].value, r, SELECTS[6].value, s); 

            const prem4 = evaluateExpression(SELECTS[8].value, r, SELECTS[9].value, t);

            const conclusion = evaluateExpression(SELECTS[10].value, p, SELECTS[11].value, s); 

            datos[i].push(prem1, prem2, prem3, prem4, conclusion);
        } catch (err) {
            console.error("Error al evaluar fila", i, err);
            datos[i].push(false, false, false, false, false);
        }
    }

    for (let i = 0; i < MAX_ROWS; i++) {
        const premisas = datos[i][5] && datos[i][6] && datos[i][7] && datos[i][8];
        const conclusion = datos[i][9];
        datos[i].push(operators(premisas, conclusion, "→"));
    }
    // validez de la inferencia
    let final = true;
    for (let i = 0; i < MAX_ROWS; i++) {
        const premisas = datos[i][5] && datos[i][6] && datos[i][7] && datos[i][8];
        const conclusion = datos[i][9];
        if (premisas && !conclusion) {
            final = false;
            console.warn("Inferencia invalida en la fila", i + 1, datos[i]);
        }
    }

    document.getElementById("resultado").textContent = final ? "Inferencia valida" : "Inferencia invalida";

    console.clear();
    console.log(final ? "VALIDA" : "INVALIDA");
    console.table(datos.map((fila, index) => ({
        Fila: index + 1,
        p: fila[0], q: fila[1], r: fila[2], s: fila[3], t: fila[4],
        Premisa1: fila[5], Premisa2: fila[6], Premisa3: fila[7], Premisa4: fila[8],
        Conclusion: fila[9], Validez: fila[10]
    })));
}

// Ejemplos predefinidos
const tautExamples = [
    ["", "→", "", "→", "", "", "→", "", "", "→", "¬", "", "→"],
    ["", "∨", "", "→", "", "", "→", "", "", "→", "", "", "→"],
    ["", "→", "", "→", "", "¬", "→", "", "", "→", "", "¬", "→"]
];

const invalExamples = [
    ["", "∨", "", "∨", "", "", "∨", "", "", "∨", "", "", "∧"],
    ["", "→", "", "→", "", "", "→", "", "", "→", "", "", "∧"],
    ["", "∨", "", "→", "", "", "∨", "", "", "∨", "", "", "→"]
];

let tautIndex = 0;
let invalIndex = 0;

function applySelectArray(arr) {
    const SELECTS = document.querySelectorAll("select");
    for (let i = 0; i < SELECTS.length; i++) {
        SELECTS[i].value = arr[i] !== undefined ? arr[i] : "";
    }
    generateTable();
}
// cargar ejemplos
function cargarEjemplo(tipo) {
    if (tipo === "tautologia") {
        applySelectArray(tautExamples[tautIndex]);
        tautIndex = (tautIndex + 1) % tautExamples.length;
        console.log("Ejemplo TAUTOLOGIA cargado. Index:", tautIndex);
        return;
    }
    if (tipo === "invalido") {
        applySelectArray(invalExamples[invalIndex]);
        invalIndex = (invalIndex + 1) % invalExamples.length;
        console.log("Ejemplo INVALIDO cargado. Index:", invalIndex);
        return;
    }
    console.warn("Tipo de ejemplo no reconocido:", tipo);
}

// Inicializacion
window.onload = function () {
    generateTable();
    document.querySelectorAll("select").forEach(select => {
        select.addEventListener("change", generateTable);
    });
};
function operators(a, b, op) {
    if (op === "∧") return a && b;
    if (op === "∨") return a || b;
    if (op === "→") return (!a) || b;
    if (op === "↔") return a === b;
    console.warn("Operador desconocido:", op);
    return false;
}

function negate(a) {
    return !a;
}
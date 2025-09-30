// Validacion de unarias y binarias
function mod(op1, op2, op3, p, q) {
    const left = op1 === "¬" ? !p : p;
    const right = op3 === "¬" ? !q : q;
    return operators(left, right, op2);
}

function calculadora(expresion) {
    let numeros = [];
    let operadores = [];
    let i = 0;

    function aplicarOperacion(op, a, b) {
        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "*") return a * b;
        if (op === "/") return a / b;
    }

    function prioridad(op) {
        if (op === "+" || op === "-") return 1;
        if (op === "*" || op === "/") return 2;
        return 0;
    }

    while (i < expresion.length) {
        if (expresion[i] === " ") {
            i++;
            continue;
        }

        if (!isNaN(expresion[i])) {
            let numero = "";

            while (
                i < expresion.length &&
                !isNaN(expresion[i]) &&
                expresion[i] !== " "
            ) {
                numero += expresion[i];
                i++;
            }

            numeros.push(parseFloat(numero));
            continue;
        }

        while (
            operadores.length > 0 &&
            prioridad(operadores[operadores.length - 1]) >= prioridad(expresion[i])
        ) {
            let b = numeros.pop();
            let a = numeros.pop();
            let op = operadores.pop();

            numeros.push(aplicarOperacion(op, a, b));
        }

        operadores.push(expresion[i]);
        i++;
    }

    while (operadores.length > 0) {
        let b = numeros.pop();
        let a = numeros.pop();
        let op = operadores.pop();

        numeros.push(aplicarOperacion(op, a, b));
    }

    return numeros.pop();
}

module.exports = calculadora;
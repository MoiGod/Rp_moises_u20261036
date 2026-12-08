
function sumarArreglo(numeros: number[]): number {
    return numeros.reduce((total, numero) => total + numero, 0);
}

function sumarRest(...numeros: number[]): number {
    return numeros.reduce((total, numero) => total + numero, 0);
}

const valores = [10, 20, 30];

// La primera función recibe un arreglo completo.
console.log("Suma con arreglo: " + sumarArreglo(valores));

// La segunda recibe números como argumentos separados.
console.log("Suma con rest: " + sumarRest(10, 20, 30));

// Spread permite enviar un arreglo a una función rest.
console.log("Suma con spread: " + sumarRest(...valores));

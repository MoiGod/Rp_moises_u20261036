
function encontrarMayor(...valores: number[]): number | null {
    if (valores.length === 0) {
        return null;
    }

    let mayor = valores[0];

    for (const valor of valores) {
        if (valor > mayor) {
            mayor = valor;
        }
    }

    return mayor;
}

console.log("Mayor venta: " + encontrarMayor(100, 250, 80));
console.log("Mayor valor: " + encontrarMayor(500, 300, 700, 200));

const resultado = encontrarMayor();

if (resultado === null) {
    console.log("No se proporcionaron valores.");
}

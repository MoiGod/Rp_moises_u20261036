
function calcularPrecioFinal(precio: number, impuesto?: number): number {
    if (impuesto !== undefined) {
        return precio + (precio * impuesto / 100);
    }

    return precio;
}

console.log("Con impuesto: $" + calcularPrecioFinal(100, 13).toFixed(2));
console.log("Sin impuesto: $" + calcularPrecioFinal(100).toFixed(2));


function calcularDescuento(precio: number, descuento: number = 10): number {
    return precio - (precio * descuento / 100);
}

console.log("Descuento normal: $" + calcularDescuento(100).toFixed(2));
console.log("Descuento especial: $" + calcularDescuento(100, 20).toFixed(2));

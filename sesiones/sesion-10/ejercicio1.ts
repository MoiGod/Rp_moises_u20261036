function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}

let area1 = calcularAreaRectangulo(5, 4);
let area2 = calcularAreaRectangulo(8, 6);

console.log("Área del primer espacio: " + area1 + " m²");
console.log("Área del segundo espacio: " + area2 + " m²");

function sumarCalificaciones(...calificaciones: number[]): number {
    let suma = 0;

    for (const nota of calificaciones) {
        suma += nota;
    }

    return suma;
}

console.log("Prueba 1: " + sumarCalificaciones(8, 9));
console.log("Prueba 2: " + sumarCalificaciones(7, 8, 9));
console.log("Prueba 3: " + sumarCalificaciones(10, 8, 9, 7, 10));

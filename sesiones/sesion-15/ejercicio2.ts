function invertirColeccion<T>(elementos: T[]): T[] {
    return [...elementos].reverse();
}

const codigos: string[] = ["DESP-101", "DESP-102", "DESP-103"];
const montos: number[] = [25.50, 40.00, 15.75];

console.log("Códigos invertidos:", invertirColeccion(codigos));
console.log("Montos invertidos:", invertirColeccion(montos));

console.log("Arreglo original:", codigos);
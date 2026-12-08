function contarElementos<T>(elementos: T[]): {
    cantidad: number;
    mensaje: string;
} {
    return {
        cantidad: elementos.length,
        mensaje: "Operación completada correctamente."
    };
}

const codigos: string[] = ["750123", "750456", "750789"];
const descripciones: string[] = ["Arroz", "Leche", "Azúcar"];
const existencias: boolean[] = [true, false, true];

console.log(contarElementos(codigos));
console.log(contarElementos(descripciones));
console.log(contarElementos(existencias));
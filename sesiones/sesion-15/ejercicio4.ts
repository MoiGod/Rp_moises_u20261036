function conservaDatoAny(dato: any): any {
    return dato;
}

function conservaDatoGenerico<T>(dato: T): T {
    return dato;
}

// Pruebas con any
const textoAny = conservaDatoAny("Hola");
const numeroAny = conservaDatoAny(25);
const booleanoAny = conservaDatoAny(true);

// Pruebas con genéricos
const textoGenerico = conservaDatoGenerico("Hola");
const numeroGenerico = conservaDatoGenerico(25);
const booleanoGenerico = conservaDatoGenerico(true);

console.log(textoAny);
console.log(numeroAny);
console.log(booleanoAny);

console.log(textoGenerico);
console.log(numeroGenerico);
console.log(booleanoGenerico);

// Con any, TypeScript permite estas operaciones,
// aunque pueden producir errores durante la ejecución.
console.log(textoAny.toFixed());

// Con genéricos, TypeScript detecta que el dato es string.
// @ts-expect-error: toFixed no existe para string.
console.log(textoGenerico.toFixed());
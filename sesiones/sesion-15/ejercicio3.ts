function identidad<T>(dato: T): T {
    return dato;
}

// Tipos inferidos
const dui = identidad("01234567-8");
const edad = identidad(21);
const solvente = identidad(true);

// Tipos explícitos
const carnet = identidad<string>("U20261036");
const nota = identidad<number>(9.5);
const activo = identidad<boolean>(true);

console.log(dui);
console.log(edad);
console.log(solvente);
console.log(carnet);
console.log(nota);
console.log(activo);
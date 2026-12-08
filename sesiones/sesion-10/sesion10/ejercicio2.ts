Get-ChildItem .\sesiones\sesion-10\sesion10\ -Forceconst esNumeroPar = (numero: number): boolean => {
    return numero % 2 === 0;
};

console.log("4 es " + (esNumeroPar(4) ? "par" : "impar"));
console.log("7 es " + (esNumeroPar(7) ? "par" : "impar"));
console.log("10 es " + (esNumeroPar(10) ? "par" : "impar"));
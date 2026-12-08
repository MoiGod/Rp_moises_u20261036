
function buscarCursos(texto: string, limite: number = 5): void {
    console.log("Buscando: " + texto);
    console.log("Máximo de resultados: " + limite);
}

buscarCursos("Programación");
buscarCursos("Bases de datos", 10);


function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
    console.log("Estudiante: " + nombre);
    console.log("Números telefónicos:");

    telefonos.forEach((telefono, indice) => {
        console.log((indice + 1) + ". " + telefono);
    });

    console.log("------------------------");
}

registrarTelefonos("Moisés", "7654-1234");
registrarTelefonos("Ana", "7654-1111", "7890-2222");
registrarTelefonos("Carlos", "7654-3333", "7890-4444", "7012-5555");

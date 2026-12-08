
function saludarEstudiante(nombre: string, apellido?: string): void {
    if (apellido) {
        console.log("Bienvenido: " + nombre + " " + apellido);
    } else {
        console.log("Bienvenido: " + nombre);
    }
}

saludarEstudiante("Moisés", "Campos");
saludarEstudiante("Ana");

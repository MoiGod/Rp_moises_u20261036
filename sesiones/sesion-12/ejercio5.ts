
function construirMensaje(...fragmentos: string[]): string {
    return fragmentos.join(" ");
}

const mensaje = construirMensaje(
    "Bienvenido",
    "a la",
    "Universidad de Oriente"
);

console.log(mensaje);

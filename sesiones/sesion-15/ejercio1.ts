function obtenerPrimero<T>(elementos: T[]): T | undefined {
    return elementos[0];
}

const nombres: string[] = ["Carlos", "Ana", "Moisés"];
const tickets: number[] = [101, 102, 103];

const primerNombre = obtenerPrimero(nombres);
const primerTicket = obtenerPrimero(tickets);

console.log("Primer usuario:", primerNombre);
console.log("Primer ticket:", primerTicket);
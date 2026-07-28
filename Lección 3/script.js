//---------------------------
//Lección 3
//---------------------------

let equipo = [ //Equipo actualmente
{ id: 1, nombre: "Pikachu", nivel: 25},
{ id: 2, nombre: "Eevee", nivel: 30},
{ id: 3, nombre: "Charizard", nivel: 50},
{ id: 4, nombre: "Scorbunny", nivel: 5},
];

function agregarPokemon(equipo, pokemon) { //Agregar pokémon al equipo
equipo.push(pokemon);
console.log(`✅ "${pokemon.nombre}" Este pokémon fue agregado al equipo.\n`);
}

function buscarPokemon(equipo, nombre) { //Buscar pokémon para agregar al equipo
const nombreBuscado = nombre.toLowerCase();
for (let i = 0; i < equipo.length; i++) {
if (equipo[i].nombre.toLowerCase() === nombreBuscado) {
return equipo[i];
}
}
return null;
}

function liberarPokemon(pokemon, id) { //Quitar un pokemon del equipo
let indice = -1;

for (let i = 0; i < equipo.length; i++) {
if (equipo[i].id === id) {
indice = i;
break;
}
}

if (indice === -1) {
console.log("❌ No se encontró un pokémon con ese id.\n");
} else {
const eliminado = equipo.splice(indice, 1)[0];

console.log(`👋 "${eliminado.nombre}" Este pokémon fue liberado del equipo.\n`);
}
}

function mostrarEquipo(equipo) { //Mostrar el equipo actual
console.log("⭐ Equipo actual:");

if (equipo.length === 0) {
console.log("No tienes ningun pokémon.");
} else {
for (let i = 0; i < equipo.length; i++) {
console.log(
` ${equipo[i].id}. ${equipo[i].nombre} -nv.${equipo[i].nivel}`,
);
}
}
}

function mostrarMenu() { //Mostrar menú
return (
"★☆★☆★☆★MENÚ★☆★☆★☆★\n" +
"1. Agregar pokémon\n" +
"2. Buscar pokémon\n" +
"3. Liberar pokémon\n" +
"4. Ver equipo\n" +
"5. Salir\n" +
"★☆★☆★☆★☆★☆★☆★☆★☆★\n" +
"Elige una opción:"
);
}
let opcion = "";
while (opcion !== "5") {
opcion = prompt(mostrarMenu());

if (opcion === null) { //Cerrar el programa
console.log("Programa fue cancelado por el usuario.");
break;
}
switch (opcion) { //Opción 1, pide nombre y nivel de pokémon a agregar.
case "1": {
const nombre = prompt("Nombre del pokémon");

const nivel = Number(prompt("Nivel del pokémon"));

let nuevoId;
if (equipo.length === 0) {
nuevoId = 1;
} else {
nuevoId = equipo[equipo.length - 1].id + 1;
}
agregarPokemon(equipo, { id: nuevoId, nombre, nivel });
break;
}

case "2": { //Opción 2, buscar pokémon.
const nombreBuscado = prompt("¿Qué pokémon necesitas?:");

const resultado = buscarPokemon(equipo, nombreBuscado);

if (resultado === null) {
console.log("Pokémon no encontrado.\n");
} else {
console.log(
`✅ Encontrado: ${resultado.nombre} - nv.${resultado.nivel}(id: ${resultado.id})\n`,
);
}
break;
}

case "3": { //Opción 3, liberar pokémon del equipo.
const idEliminar = Number(prompt("Id del pokémon que quieres liberar:"));

liberarPokemon(equipo, idEliminar);
break;
}

case "4": { //Opción 4, muestra el equipo actual.
mostrarEquipo(equipo);
break;
}

case "5": { //Opción 5, cerrar el programa.
console.log("¡Nos vemos!");
break;
}

default: { //Si no se escribe el número de una opcion válida.
console.log("Esa opción no válida, por favor, intenta de nuevo.\n");
}
}
}
//---------------------------
//Lección 5
//---------------------------

//arreglo de objetos
const listaUsuario = [
    {id: 1, nombre: "Luis", edad: 20, activo: true},
    {id: 2, nombre: "Angela", edad: 25, activo: false},
    {id: 3, nombre: "Pablo", edad: 40, activo: true}
];
//usando foreach
console.log("---forEach---");
listaUsuario.forEach(usuario => {
  console.log(`Usuario: ${usuario.nombre}, Edad: ${usuario.edad}, Activo: ${usuario.activo}`);
});
//recorriendo con map
console.log("---map---");
const nombresMayusculas = listaUsuario.map(usuario => {
  return usuario.nombre.toUpperCase();
});
console.log(nombresMayusculas);//todos los nombres en MAYÚSCULAS
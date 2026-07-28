//---------------------------
//Lección 2
//---------------------------

const nombreApp = "Calculadora";//Variables fijas
console.log("iniciando: " + nombreApp);
let resultado = 0;
//Pedir a usario a ingresar dos números
let numero1 = parseFloat(prompt("Ingresa el primer número:"));
let numero2 = parseFloat(prompt("Ingresa el segundo número:"));
//Pedir al usuario que operación quier realizar
let operacion = prompt("¡Elige una operación! (+, -, *, /)");
//Si hay errores
if (isNaN(numero1) || isNaN(numero2)) {
    alert("⚠️ Error: Uno o ambos datos que ingresaste no son números válidos");
    console.log("❌ Error: No ingresaste números válidos.");
} else {
    //Estructura switch para procesar operación matemática
switch (operacion) {
    case "+":
        resultado = numero1 + numero2;
        alert("✔️ La suma es: " + resultado);
        break;
    case "-":
        resultado = numero1 - numero2;
        alert("✔️ La resta es: " + resultado);
        break;
    case "*":
        resultado = numero1 * numero2;
        alert("✔️ La multiplicación es: " + resultado);
        break;
    case "/":
    //Condicional para evitar divición por cero
    if (numero2 === 0) {
        alert("❌ Error: No se puede dividir por cero");
        resultado = "Indefinido";
    } else {
        resultado = numero1 / numero2;
        alert("✔️ La división es: " + resultado);
        }
        break;
default:
    alert("❌ Operación no válida. Debes usar +, -, * o /.");
    resultado = "No calculado";
}
//Resumen de la operación en la consola
console.log("✔️ Operación realizada: " + numero1 + " " + operacion + " " + numero2);
console.log("✔️ Resultado final: " + resultado);
}
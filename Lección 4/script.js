const nombre = "Calculadora";
let resultado = 0;
//Función para que Javascript pregunte sobre los números al cargar la página
let a = parseFloat (prompt("Ingresa el primer número:"));
let b = parseFloat (prompt("Ingresa el segundo número:"));
let operacion = prompt("¡Elige una operación! (+, -, *, /)");
//Para evitar que se ingresen letras y no números
if (isNaN(a) || isNaN(b)) {
    alert("⚠️ Error: Uno o ambos datos que ingresaste no son números válidos");
    console.log("❌ Error: No ingresaste números válidos.");
    }
else {
//Matemática básica y parametros para recibir un resultado
switch (operacion) {
    case "+":
        resultado = a + b;
        alert("✔️ La suma es: " + resultado);
        break;
    case "-":
        resultado = a - b;
        alert("✔️ La resta es: " + resultado);
        break;
    case "*":
        resultado = a * b;
        alert("✔️ La multiplicación es: " + resultado);
        break;
    case "/":
    if (b === 0) {
        alert("❌ Error: No se puede dividir por cero");
        resultado = "Indefinido";
    } else {
        resultado = a / b;
        alert("✔️ La división es: " + resultado);
        }
        break;
default:
    alert("❌ Operación no válida. Debes usar +, -, * o /.");
    resultado = "No calculado";
}
console.log("✔️ Operación realizada: " + a + " " + operacion + " " + b);
console.log("✔️ Resultado final: " + resultado);
}
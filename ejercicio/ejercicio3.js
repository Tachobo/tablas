// Archivo: ejercicio/ejercicio3.js

// importar función
import { generarTabla } from "../modulo/index.js";

// pedir numero
let numero = parseInt(prompt("Ingrese el número base de la tabla de multiplicar"));

// Validar que se haya ingresado un número
if (isNaN(numero) || numero === null) {
    alert("Entrada inválida o cancelada. Por favor, ingresa un número.");
} else {
    // 1. Aplica la función para obtener el array de líneas formateadas
    let resultadosArray = generarTabla(numero);

    // 2. Combina el array en una sola cadena, usando '\n' para salto de línea
    const tablaVertical = resultadosArray.join('\n');

    // 3. Muestra la tabla en formato vertical en la alerta
    alert(`=== TABLA DE MULTIPLICAR DEL ${numero} ===\n\n${tablaVertical}`);
    
    console.log(`Tabla del ${numero}:\n${tablaVertical}`);
}
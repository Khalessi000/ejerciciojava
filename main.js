// Ejercicio 2: Simulador de compra con operaciones matemáticas y concatenación

// 1. Definición de variables fijas (Valores numéricos)
let precioProducto = 1500; // Precio de unos auriculares, por ejemplo
let descuento = 200;       // Descuento fijo en la compra total

// 2. Captura de datos: Pedimos al usuario la cantidad que desea llevar
let cantidadString = prompt("Auriculares en promoción a $1500. ¿Cuántas unidades deseas comprar?");
let cantidad = Number(cantidadString); // Convertimos el texto del prompt a número

// 3. Algoritmo / Operaciones matemáticas
let subtotal = precioProducto * cantidad; // Multiplicación
let totalFinal = subtotal - descuento;    // Resta

// 4. Variable constante para mantener el orden con los espacios en blanco
const ESPACIO = " ";

// 5. Salida de datos 1: Ventana emergente (Alert) confirmando el proceso
alert("Calculando tu pedido con un descuento de $200...");

// 6. Salida de datos 2: Resumen detallado impreso en la Consola del navegador
console.log("--- RESUMEN DE COMPRA ---");
console.log("Producto: Auriculares");
console.log("Cantidad solicitada:" + ESPACIO + cantidad);
console.log("Subtotal: $" + ESPACIO + subtotal);
console.log("Total a pagar (con descuento aplicado): $" + ESPACIO + totalFinal);
console.log("-------------------------");
// Ejemplo de uso de Arrow Functions

// 1) Arrow function simple sin parámetros
const saludo = () => "Hola desde una arrow function";

// 2) Arrow function con un parámetro
const cuadrado = x => x * x;

// 3) Arrow function con múltiples parámetros
const suma = (a, b) => a + b;

// 4) Arrow function dentro de un evento
const mostrarMensaje = (mensaje) => {
  document.getElementById("salida").textContent = mensaje;
};

// --- Eventos en botones ---
document.getElementById("btnSaludo").addEventListener("click", () => {
  mostrarMensaje(saludo());
});

document.getElementById("btnSuma").addEventListener("click", () => {
  const resultado = suma(5, 7);
  mostrarMensaje("La suma de 5 + 7 = " + resultado + " y su cuadrado es " + cuadrado(resultado));
});
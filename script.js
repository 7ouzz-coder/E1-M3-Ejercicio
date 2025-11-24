// Captura de datos con prompt
const nombreCompleto = prompt("Ingresa tu nombre completo:");
const email = prompt("Ingresa tu correo electrónico:");
const password = prompt("Ingresa tu contraseña:");

// Constante para el tamaño mínima de la contraseña
const tamano_min_password = 8;

// Validar que el nombre no este vacio
if (nombreCompleto === "" || nombreCompleto === null) {
  console.log("Error: El campo 'nombre' no puede estar vacío");
} else if (email === "" || email === null) {
  // Validar que el email no este vacio
  console.log("Error: El campo 'correo electrónico' no puede estar vacío");
} else if (password === "" || password === null) {
  // Validar que la contraseña no este vacia
  console.log("Error: El campo 'contraseña' no puede estar vacío");
} else if (password.length < tamano_min_password) {
  // Validar el tamaño minimo de la contraseña
  console.log(
    `Error: La contraseña debe tener al menos ${tamano_min_password} caracteres`
  );
} else {
  // Si todas las validaciones pasaron, mostrar mensaje de éxito
  console.log(`Registro exitoso. ¡Bienvenido, ${nombreCompleto}!`);
}
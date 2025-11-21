const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ejecutarOpcion(opcion) {
  switch (opcion) {

    case "1":
      console.log("Realizando un Retiro de Efectivo…");
      break;

    case "2":
      console.log("Consultando Saldo en Cuenta…");
      break;

    case "3":
      console.log("Accediendo a Transferencias…");
      break;

    case "salir":
      console.log("Saliendo del sistema. ¡Gracias!");
      break;

    default:
      console.log("Opcion no reconocida. Por favor, intente de nuevo.");
  }
}

console.log("\n=== MENU DEL CAJERO ===");
console.log("1. Retiro de efectivo");
console.log("2. Consulta de saldo");
console.log("3. Transferencias");
console.log("Escriba 'salir' para terminar\n");

rl.question("Seleccione una opciOn: ", (opcion) => {
  ejecutarOpcion(opcion);
  rl.close();
});
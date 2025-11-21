const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function clasificarCalificacion(calificacion) {
  switch (calificacion) {

    case "A":
    case "a":
      console.log("Excelente rendimiento");
      break;

    case "B":
    case "b":
      console.log("Buen rendimiento");
      break;

    case "C":
    case "c":
      console.log("Rendimiento satisfactorio");
      break;

    case "D":
    case "d":
      console.log("Necesita mejorar");
      break;

    case "F":
    case "f":
      console.log("Reprobado");
      break;

    default:
      console.log("Calificacin no valida.");
  }
}

rl.question("Ingrese una calificacion (A, B, C, D, F): ", (letra) => {
  clasificarCalificacion(letra);
  rl.close();
});
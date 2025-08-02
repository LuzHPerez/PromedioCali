let calificaciones = [];
let total = 0;

for (let i = 1; i <= 4; i++) {
  let calificacion;

  // Validar que se introduzca un número válido entre 0 y 100
  do {
    calificacion = parseFloat(prompt(`Introduce la calificación #${i} (0-100):`));
  } while (isNaN(calificacion) || calificacion < 0 || calificacion > 100);

  calificaciones.push(calificacion);
  total += calificacion;
}

let promedio = total / calificaciones.length;
let resultado = promedio >= 60 ? "Aprobado" : "Reprobado";

// Mostrar el resultado en el HTML
document.getElementById("resultado").innerHTML = 
  `Calificaciones: ${calificaciones.join(", ")}<br>
  Promedio: ${promedio.toFixed(2)}<br>
  Estado: <strong>${resultado}</strong>`;
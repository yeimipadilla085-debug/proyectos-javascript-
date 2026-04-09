"use strict";

function convertir(valor, unidadOrigen, unidadDestino) {
    if (valor === undefined || unidadOrigen === undefined || unidadDestino === undefined) {
      return "error, debes ingresar valor, unidadOrigen y unidadDestino";
    }

       // Validar que el valor sea un número
          if (isNaN(valor)) {
    return "error: el valor debe ser un número";
    }



//datos
//Temperatura: C, F, K

 if (unidadOrigen === "c" && unidadDestino === "f") {
  return (valor * 9/ 5) + 32;
} if (unidadOrigen === "c" && unidadDestino === "k") {
  return valor + 273.15;
} if (unidadOrigen === "f" && unidadDestino === "c") {
  return ((valor - 32) * 5/ 9);
}if (unidadOrigen === "f" && unidadDestino === "k") {
  return ((valor - 32) * 5/ 9) + 273.15;
}if (unidadOrigen === "k" && unidadDestino === "c") {
  return valor - 273.15;
}if (unidadOrigen === "k" && unidadDestino === "f") {
  return ((valor - 273.15) * 9/ 5) + 32;
}
//Longitud

if (unidadOrigen === "m" && unidadDestino === "cm") {
  return (valor * 100);
  }if (unidadOrigen === "m" && unidadDestino === "km") {
  return (valor / 1000);
} if (unidadOrigen === "cm" && unidadDestino === "m") {
  return (valor / 100);
} if (unidadOrigen === "cm" && unidadDestino === "km") {
  return (valor / 100000);
} if (unidadOrigen === "km" && unidadDestino === "m") {
  return (valor * 1000);
} if (unidadOrigen === "km" && unidadDestino === "cm") {
  return (valor * 100000);
}
//Peso

if (unidadOrigen === "kg" && unidadDestino === "g") {
  return (valor * 1000);
} if (unidadOrigen === "kg" && unidadDestino === "lb") {
  return (valor * 2.20462);
} if (unidadOrigen === "g" && unidadDestino === "kg") {
  return (valor / 1000);
} if (unidadOrigen === "g" && unidadDestino === "lb") {
  return (valor / 453.592);
} if (unidadOrigen === "lb" && unidadDestino === "kg") {
  return (valor / 2.20462);
} if (unidadOrigen === "lb" && unidadDestino === "g") {
  return (valor * 453.592);
}

    return "Error: No se puede convertir de " + unidadOrigen + " a " + unidadDestino;
}


console.log(convertir(25, 'c', 'f'));
console.log(convertir(100, 'm', 'cm'));
console.log(convertir(5, 'kg', 'lb'));
console.log(convertir(10, 'm', 'kg'));

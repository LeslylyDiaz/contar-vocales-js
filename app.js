// Array para guardar palabras
let palabras = [];

// Solicitar cantidad de palabras
let cantidad = parseInt(
    prompt("¿Cuántas palabras desea contar? ingresar un número")
);

// Solicitar palabras al usuario
for (let i = 0; i < cantidad; i++) {

    let palabra = prompt(`Ingrese la palabra ${i + 1}:`);

    palabras.push(palabra);
}

// Convertir array en string
let textoCompleto = palabras.join("");

// Función expresiva para contar vocales
const contarVocales = (palabra) => {

    let cantidadVocales = 0;

    // Vocales válidas
    let vocales = ["a", "e", "i", "o", "u"];

    // Convertir texto a minúsculas
    palabra = palabra.toLowerCase();

    // Recorrer caracteres
    for (let caracter of palabra) {

        // Verificar si es vocal
        if (vocales.includes(caracter)) {

            cantidadVocales++;
        }
    }

    return cantidadVocales;
};

// Guardar resultado
let resultado = contarVocales(textoCompleto);

// Mostrar resultado
alert(`La cantidad total de vocales es: ${resultado}`);

console.log(
    "La cantidad total de vocales es: %d",
    resultado
);
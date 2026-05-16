//  Escuchar el click en el botón de calcular
document.getElementById('btnCalcular').addEventListener('click', function() {
    
    //  Obtener el valor del campo de texto
    const textoInput = document.getElementById('numeros').value;
    
    //  Convertir el texto en un array usando la coma como separador
    const arrayCadenas = textoInput.split(',');
    
    // Variables acumuladoras para las sumas inicializadas en cero
    let sumaPares = 0;
    let sumaImpares = 0;

    //  Bucle "for" clásico para recorrer elemento por elemento
    for (let i = 0; i < arrayCadenas.length; i++) {
        
        // Convertir cada elemento de texto a número entero y eliminar espacios vacíos
        const numero = parseInt(arrayCadenas[i].trim(), 10);
        
        // Verificar si la conversión dio un número válido
        if (!isNaN(numero)) {
            
            // Evaluar si el número es par usando el operador de residuo (%)
            if (numero % 2 === 0) {
                sumaPares += numero; 
            } else {
                sumaImpares += numero; 
            }
        }
    }

    // Mostrar los resultados finales en las etiquetas del HTML
    document.getElementById('resultadoPares').textContent = sumaPares;
    document.getElementById('resultadoImpares').textContent = sumaImpares;
});


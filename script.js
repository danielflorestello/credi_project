const range = document.getElementById('montoRange');
const montoValue = document.getElementById('montoValue');
const cuota = document.getElementById('cuota');
const plazoSelect = document.querySelector('select'); // Seleccionamos el dropdown

function calcularCuota() {
     montoValue.innerText = range.value;
     const meses = parseInt(plazoSelect.value);
     
     // Cálculo: (Monto / Meses) + 5% de interés total prorrateado
     let calculo = (range.value / meses) * 1.05;
     cuota.innerText = `S/ ${calculo.toFixed(2)}`;
}

// Escuchar cambios en la barra y en el selector de meses
range.addEventListener('input', calcularCuota);
plazoSelect.addEventListener('change', calcularCuota);
// Obtener referencias a los elementos del DOM
const button = document.getElementById('btn');
const result = document.getElementById('result');

// Agregar evento de clic al botón
button.addEventListener('click', () => {
    result.textContent = '¡Botón clickeado!';
});

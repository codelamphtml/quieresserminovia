const sobre = document.getElementById('sobre');
const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const pantallaFinal = document.getElementById('pantalla-final');
const titulo = document.querySelector('.titulo-inicial');

// 1. Abrir el sobre al hacer click
sobre.addEventListener('click', () => {
    sobre.classList.add('open');
    titulo.style.display = 'none'; // Ocultamos el título de "tienes una carta"
});

// 2. Acción del botón SÍ
btnSi.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el click cierre o afecte al sobre
    sobre.style.display = 'none'; // Ocultamos el sobre
    pantallaFinal.style.display = 'block'; // Mostramos la celebración
    lanzarConfeti(); // (Opcional) Efecto extra
});

// 3. Acción del botón NO (Se mueve para que no le den click)
btnNo.addEventListener('mouseover', moverBoton);
btnNo.addEventListener('touchstart', moverBoton); // Para celular

function moverBoton(e) {
    e.stopPropagation();
    // Calculamos una posición aleatoria limitada dentro de la carta
    const x = Math.random() * 100 - 50; // Mueve entre -50px y 50px
    const y = Math.random() * 100 - 50;
    
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
}

// Función simple de confeti (Efecto visual)
function lanzarConfeti() {
    // Aquí podrías agregar una librería de confeti, 
    // pero para mantenerlo simple, cambiamos el color de fondo
    document.body.style.backgroundColor = "#ffeaa7";
}
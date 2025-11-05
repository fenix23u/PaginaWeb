const inner = document.querySelector('.inner');
const cards = document.querySelectorAll('.card');
const totalCards = cards.length;
const radius = parseInt(getComputedStyle(inner).getPropertyValue('--radius'));
const textElement = document.getElementById('text');
const message = "Ven con nosotros y vive la aventura que siempre soñaste en Bolivia...";
const typingSpeed = 75; // milisegundos por letra
const pauseTime = 5000;  // tiempo que se queda el mensaje escrito

let rotationY = 0;
let targetRotation = 0;
let isPaused = false;
const speed = 0.1; // Velocidad de rotación automática

// Animación del carrusel
function animate() {
  if (!isPaused) {
    rotationY += speed;
  } else {
    rotationY += (targetRotation - rotationY) * 0.08; // suaviza la rotación hacia target
  }
  inner.style.transform = `rotateY(${rotationY}deg)`;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

// Función para centrar la carta clickeada
function focusCard(card) {
  const index = parseInt(card.style.getPropertyValue('--index'));
  const anglePerCard = 360 / totalCards;
  targetRotation = -index * anglePerCard;
  
  // Restaurar z-index de todas
  cards.forEach(c => c.style.zIndex = 2);

  // Resaltar carta clickeada
  card.style.zIndex = 10;
}

function typeMessage() {
  textElement.textContent = '';
  let index = 0;

  const typingInterval = setInterval(() => {
    textElement.textContent += message.charAt(index);
    index++;
    if (index === message.length) {
      clearInterval(typingInterval);
      // Espera unos segundos antes de borrar y volver a escribir
      setTimeout(typeMessage, pauseTime);
    }
  }, typingSpeed);
}
typeMessage();

// Click en cartas
cards.forEach(card => {
  card.addEventListener('click', () => {
    isPaused = true; // Pausa el movimiento automático
    focusCard(card);
    
    // Después de 10 segundos, vuelve a rotación normal
    setTimeout(() => {
      isPaused = false;
      cards.forEach(c => c.style.zIndex = 2); // Reset z-index
    }, 10000);
  });
});


const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// --- Estrellas Estáticas ---
const stars = [];
const numStars = 300;
for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.2,
        opacity: Math.random() * 0.5 + 0.2
    });
}

function drawStaticStars() {
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        // Efecto de parpadeo
        const opacity = star.opacity * (Math.random() * 0.5 + 0.5);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
    });
}

// --- Estrellas Fugaces ---
const shootingStars = [];
function createShootingStar() {
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * 100, // Comienzan cerca de la parte superior
        len: Math.random() * 80 + 10,
        speed: Math.random() * 8 + 5,
        angle: Math.PI / 4 + (Math.random() * Math.PI / 4 - Math.PI / 8), // Ángulo diagonal
        opacity: 1
    });
}

function updateAndDrawShootingStars() {
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.speed * Math.cos(s.angle);
        s.y += s.speed * Math.sin(s.angle);
        s.opacity -= 0.02;

        if (s.opacity <= 0) {
            shootingStars.splice(i, 1);
            return;
        }

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        const endX = s.x - s.len * Math.cos(s.angle);
        const endY = s.y - s.len * Math.sin(s.angle);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = `rgba(255, 255, 224, ${s.opacity})`; // Amarillo claro
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}


// --- Bucle de Animación ---
function animate() {
    requestAnimationFrame(animate);

    // Gradiente de cielo nocturno
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0f0f24'); // Azul oscuro
    gradient.addColorStop(1, '#04040c'); // Casi negro
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawStaticStars();
    updateAndDrawShootingStars();
}

// Crear una nueva estrella fugaz periódicamente
setInterval(createShootingStar, 1500); // Cada 1.5 segundos

animate();

// --- Reloj ---
const clockElement = document.getElementById('clock');

function updateClock() {
    const now = new Date();
    
    // Formato dd/mm/aaaa
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Los meses son 0-indexados
    const year = now.getFullYear();
    const formattedDate = `${day}/${month}/${year}`;

    const time = now.toLocaleTimeString('es-ES');
    
    clockElement.innerHTML = `${formattedDate}<br>${time}`;
}

// Actualizar el reloj cada segundo
setInterval(updateClock, 1000);
updateClock(); // Llamada inicial para que no haya retraso

// --- Reproductor de Audio ---
const playButton = document.getElementById('play-button');
const song = document.getElementById('song');

playButton.addEventListener('click', () => {
    if (song.paused) {
        song.play();
        playButton.classList.remove('play');
        playButton.classList.add('pause');
    } else {
        song.pause();
        playButton.classList.remove('pause');
        playButton.classList.add('play');
    }
});

// El atributo 'loop' en la etiqueta <audio> se encarga de la repetición.

// --- Autoplay con el primer clic ---
function playOnFirstInteraction() {
    // Intenta reproducir la canción
    song.play().then(() => {
        // Si tiene éxito, actualiza el ícono y quita este listener para que no se ejecute más
        playButton.classList.remove('play');
        playButton.classList.add('pause');
        document.removeEventListener('click', playOnFirstInteraction);
        document.removeEventListener('touchstart', playOnFirstInteraction);
    }).catch(error => {
        // La reproducción automática falló, probablemente porque el usuario no ha interactuado con la página.
        // No es un error crítico, simplemente esperamos a que el usuario presione el botón de play.
        // Quitamos el listener para no volver a intentarlo.
        document.removeEventListener('click', playOnFirstInteraction);
        document.removeEventListener('touchstart', playOnFirstInteraction);
    });
}

// Añadimos el listener para el primer clic o toque
document.addEventListener('click', playOnFirstInteraction);
document.addEventListener('touchstart', playOnFirstInteraction);

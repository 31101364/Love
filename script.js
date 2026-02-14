// Falling hearts effect
const colors = ['#ff4d6d', '#ff80ab', '#ff1a75'];
const numHearts = 30;

for (let i = 0; i < numHearts; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.animationDuration = Math.random() * 5 + 5 + 's';
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.position = 'absolute';
    heart.style.pointerEvents = 'none';
    heart.style.opacity = 0.8;
    heart.style.animationName = 'fall';
    heart.style.animationTimingFunction = 'linear';
    heart.style.animationIterationCount = 'infinite';
    document.body.appendChild(heart);
}

// Animation keyframes added via JS
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes fall {
    0% { transform: translateY(-10px) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}`, styleSheet.cssRules.length);

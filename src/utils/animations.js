// Animation utility functions

export const createConfetti = (x, y, container) => {
  const colors = ['#FF6B9D', '#FFD93D', '#6BCF7F', '#4A90E2', '#B565D8', '#FF8C42'];
  const confettiCount = 15;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    const size = Math.random() * 10 + 5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.position = 'absolute';
    confetti.style.left = `${x}px`;
    confetti.style.top = `${y}px`;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.backgroundColor = color;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '1000';

    container.appendChild(confetti);

    const angle = (Math.PI * 2 * i) / confettiCount;
    const velocity = Math.random() * 200 + 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 100;

    animateConfetti(confetti, vx, vy, container);
  }
};

const animateConfetti = (element, vx, vy, container) => {
  let x = parseFloat(element.style.left);
  let y = parseFloat(element.style.top);
  let velocityX = vx;
  let velocityY = vy;
  const gravity = 500;
  let opacity = 1;
  let rotation = 0;
  const rotationSpeed = Math.random() * 360 - 180;

  const startTime = Date.now();
  const duration = 1500;

  const animate = () => {
    const elapsed = Date.now() - startTime;
    const deltaTime = 0.016; // ~60fps

    if (elapsed > duration) {
      container.removeChild(element);
      return;
    }

    velocityY += gravity * deltaTime;
    x += velocityX * deltaTime;
    y += velocityY * deltaTime;
    rotation += rotationSpeed * deltaTime;
    opacity = 1 - (elapsed / duration);

    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
    element.style.opacity = opacity;
    element.style.transform = `rotate(${rotation}deg)`;

    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
};

export const createSparkle = (x, y, container) => {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.position = 'absolute';
  sparkle.style.left = `${x - 15}px`;
  sparkle.style.top = `${y - 15}px`;
  sparkle.style.width = '30px';
  sparkle.style.height = '30px';
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '1000';
  sparkle.innerHTML = '⭐';
  sparkle.style.fontSize = '30px';

  container.appendChild(sparkle);

  setTimeout(() => {
    container.removeChild(sparkle);
  }, 600);
};

export const createHeartAnimation = (x, y, container) => {
  const heart = document.createElement('div');
  heart.style.position = 'absolute';
  heart.style.left = `${x - 20}px`;
  heart.style.top = `${y - 20}px`;
  heart.style.fontSize = '40px';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '1000';
  heart.innerHTML = '❤️';

  container.appendChild(heart);

  let currentY = y;
  let opacity = 1;

  const animate = () => {
    currentY -= 2;
    opacity -= 0.02;

    heart.style.top = `${currentY}px`;
    heart.style.opacity = opacity;

    if (opacity > 0) {
      requestAnimationFrame(animate);
    } else {
      container.removeChild(heart);
    }
  };

  requestAnimationFrame(animate);
};
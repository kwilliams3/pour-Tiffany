import confetti from 'canvas-confetti';

export function fireLoveConfetti() {
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;

  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // standard colorful confetti
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#f472b6', '#fb7185', '#fda4af', '#fbbf24', '#e879f9', '#ffffff']
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#f472b6', '#fb7185', '#fda4af', '#fbbf24', '#e879f9', '#ffffff']
    });
  }, 250);
}

export function fireHeartBurst() {
  // Burst from middle
  const scalar = 2;
  const heartShape = confetti.shapeFromText({ text: '❤️', scalar });

  confetti({
    shapes: [heartShape],
    scalar,
    particleCount: 40,
    spread: 100,
    origin: { y: 0.6 },
    zIndex: 9999
  });

  setTimeout(() => {
    const roseShape = confetti.shapeFromText({ text: '🌹', scalar });
    const starShape = confetti.shapeFromText({ text: '✨', scalar });
    confetti({
      shapes: [roseShape, starShape],
      scalar,
      particleCount: 30,
      spread: 140,
      origin: { y: 0.5 },
      zIndex: 9999
    });
  }, 400);
}

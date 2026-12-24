document.getElementById("year").textContent = new Date().getFullYear();

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() { this.reset(); this.y = Math.random() * canvas.height; }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.size = Math.random() * 2.5 + 1;
    this.speedY = Math.random() * 0.8 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.6 + 0.2;
    this.hue = Math.random() < 0.5 ? 195 : 285;
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) this.reset();
  }
  draw() {
    const color = this.hue === 195
      ? `hsla(195, 100%, 65%, ${this.opacity})`
      : `hsla(285, 90%, 65%, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = this.size * 6;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

if (!reduceMotion) {
  for (let i = 0; i < 100; i++) particles.push(new Particle());
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => { particle.update(); particle.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

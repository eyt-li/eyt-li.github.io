const projects = [
  {
    title: "Game Collection",
    icon: "🎮",
    category: "game",
    tags: ["Games", "Arcade", "Collection"],
    description: "A curated collection of playable games and interactive experiments.",
    status: "● Live",
    link: "https://eyt-li.github.io/Games/",
    thumb: "linear-gradient(135deg, #1a2025, #1a0a2e)"
  },
  {
    title: "Match Planner",
    icon: "📅",
    category: "app",
    tags: ["App", "Scheduling", "Sports"],
    description: "A match planning app for organizing games and schedules.",
    status: "● Repository",
    link: "https://github.com/eyt-li/match-planner",
    thumb: "linear-gradient(135deg, #3216da, #1b8a46)"
  },
  {
    title: "42 KL Rush Project",
    icon: "💻",
    category: "website",
    tags: ["Website", "Programming", "Team"],
    description: "A collaborative project built during the 42 KL rush.",
    status: "● Repository",
    link: "https://github.com/eyt-li/42-KL-Rush-Project",
    thumb: "linear-gradient(135deg, #1e1a30, #154a62)"
  }
];

const grid = document.getElementById("projectsGrid");

grid.innerHTML = projects.map((project) => `
  <article class="project-card" data-category="${project.category}">
    <div class="project-thumb" style="--thumb:${project.thumb}">
      <span class="project-icon">${project.icon}</span>
    </div>
    <div class="project-info">
      <h3>${project.title}</h3>
      <div class="project-tags">
        ${project.tags.map((tag, index) => `<span class="tag${index === 0 ? " highlight" : ""}">${tag}</span>`).join("")}
      </div>
      <p>${project.description}</p>
      <div class="project-meta">
        <span class="project-status">${project.status}</span>
        <a class="view-btn" href="${project.link}" target="_blank" rel="noreferrer">View</a>
      </div>
    </div>
  </article>
`).join("");

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle(
        "hidden",
        button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter
      );
    });
  });
});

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

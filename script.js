// 打字動畫
const typing = document.querySelector(".typing");
if (typing) {
  let text = typing.textContent;
  typing.textContent = "";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      typing.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 120);
    }
  }
  typeWriter();
}

// Lightbox 功能
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const images = document.querySelectorAll(".gallery img");
const close = document.querySelector(".close");

images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

close.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// 🌸 櫻花飄落效果
const canvas = document.getElementById("sakura");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let petals = [];
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Petal {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 8 + 5;
      this.speed = Math.random() * 1 + 0.5;
      this.wind = Math.random() * 2 - 1;
    }
    update() {
      this.y += this.speed;
      this.x += this.wind * 0.5;
      if (this.y > canvas.height) {
        this.y = -10;
        this.x = Math.random() * canvas.width;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,182,193,0.8)";
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initPetals(count) {
    for (let i = 0; i < count; i++) {
      petals.push(new Petal());
    }
  }
  initPetals(50);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(petal => {
      petal.update();
      petal.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ✨ 星空流動效果
const starCanvas = document.getElementById("stars");
if (starCanvas) {
  const starCtx = starCanvas.getContext("2d");
  let stars = [];

  function resizeStarCanvas() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }
  resizeStarCanvas();
  window.addEventListener("resize", resizeStarCanvas);

  class Star {
    constructor() {
      this.x = Math.random() * starCanvas.width;
      this.y = Math.random() * starCanvas.height;
      this.size = Math.random() * 2;
      this.speed = Math.random() * 0.5 + 0.2;
    }
    update() {
      this.y += this.speed;
      if (this.y > starCanvas.height) {
        this.y = 0;
        this.x = Math.random() * starCanvas.width;
      }
    }
    draw() {
      starCtx.beginPath();
      starCtx.fillStyle = "rgba(255,255,255,0.8)";
      starCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      starCtx.fill();
    }
  }

  function initStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push(new Star());
    }
  }
  initStars(150);

  function animateStars() {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach(star => {
      star.update();
      star.draw();
    });
    requestAnimationFrame(animateStars);
  }
  animateStars();
}

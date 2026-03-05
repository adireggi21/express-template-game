const canvas = document.getElementById('bg-fireflies');
const ctx = canvas.getContext('2d');

let w, h;
const fireflies = [];
const COUNT = 60;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Firefly {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.r = Math.random() * 3 + 2;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.alpha = Math.random();
        this.fade = Math.random() * 0.02 + 0.005;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        this.alpha += this.fade;
        if (this.alpha <= 0 || this.alpha >= 1) this.fade *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(145, 255, 231, ${this.alpha})`;
        ctx.fill();
    }
}

// init
for (let i = 0; i < COUNT; i++) {
    fireflies.push(new Firefly());
}

function animatedfireflies() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireflies.forEach(f => {
        f.update();
        f.draw();
    });
    requestAnimationFrame(animatedfireflies);
}

animatedfireflies();
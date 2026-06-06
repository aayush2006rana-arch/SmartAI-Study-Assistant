const canvas = document.getElementById("auroraCanvas");
const ctx = canvas.getContext("2d");

let w, h;
let t = 0;

function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

function draw(){
    t += 0.006;

    ctx.clearRect(0, 0, w, h);

    let bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#020617");
    bg.addColorStop(0.45, "#07002d");
    bg.addColorStop(1, "#12002f");

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    wave("#2563eb", 0.35, 0.7, h * 0.45, 90);
    wave("#7c3aed", 0.32, 1.0, h * 0.55, 120);
    wave("#ec4899", 0.25, 1.3, h * 0.62, 150);
    wave("#38bdf8", 0.22, 1.6, h * 0.50, 70);

    stars();

    requestAnimationFrame(draw);
}

function wave(color, alpha, speed, base, amp){
    ctx.beginPath();

    ctx.moveTo(0, h);

    for(let x = 0; x <= w; x += 10){
        let y =
        base +
        Math.sin(x * 0.006 + t * speed) * amp +
        Math.sin(x * 0.012 + t * speed * 1.8) * 45;

        ctx.lineTo(x, y);
    }

    ctx.lineTo(w, h);
    ctx.closePath();

    let grad = ctx.createLinearGradient(0, base - amp, w, base + amp);
    grad.addColorStop(0, color);
    grad.addColorStop(0.5, "rgba(255,255,255,0.25)");
    grad.addColorStop(1, color);

    ctx.globalAlpha = alpha;
    ctx.filter = "blur(45px)";
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.filter = "none";
    ctx.globalAlpha = 1;
}

function stars(){
    ctx.fillStyle = "rgba(255,255,255,0.45)";

    for(let i = 0; i < 70; i++){
        let x = (Math.sin(i * 99) * 10000) % w;
        let y = (Math.cos(i * 88) * 10000) % h;

        x = Math.abs(x);
        y = Math.abs(y);

        ctx.globalAlpha = 0.25 + Math.sin(t * 2 + i) * 0.25;
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
}

draw();
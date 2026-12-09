const canvas = document.getElementById("ciel");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particules = [];

function explosion() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;
    const couleur = "hsl(" + Math.random() * 360 + ", 100%, 60%)";
    for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const vitesse = Math.random() * 5 + 1;
        particules.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * vitesse,
            vy: Math.sin(angle) * vitesse,
            vie: 100,
            couleur: couleur
        });
    }
}
function animer() {
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 0.2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "source-over";
    for (const p of particules) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.vie -= 1;
        ctx.globalAlpha = p.vie / 100;
        ctx.fillStyle = p.couleur;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
    particules = particules.filter(p => p.vie > 0);
    requestAnimationFrame(animer);
}
explosion();
setInterval(explosion, 700);
animer();
setTimeout(function () {
    document.getElementById("message").style.display = "block";
}, 4000);
const musique = document.getElementById("musique");
const bouton = document.getElementById("bouton");
function jouerMusique() {
    musique.play()
    .then(function () {
        bouton.style.display = "none";
    })
    .catch(function () {

    })
}
jouerMusique();
document.addEventListener("click", jouerMusique);
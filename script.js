
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

const mouse = {
    x: null,
    y: null,
    radius: 150
};

// Adjust canvas size

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    createParticles();
}

// Detect mouse movement

window.addEventListener("mousemove", function (event) {
    const rect = canvas.getBoundingClientRect();

    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

window.addEventListener("mouseout", function () {
    mouse.x = null;
    mouse.y = null;
});

// Create individual particles

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) {
            this.speedX *= -1;
        }

        if (this.y > canvas.height || this.y < 0) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.fillStyle = "#ff3333";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff3333";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

// Generate particles

function createParticles() {
    particles = [];

    const count = Math.min(
        120,
        Math.floor(canvas.width * canvas.height / 10000)
    );

    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

// Connect nearby particles

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {

        for (let b = a + 1; b < particles.length; b++) {

            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 130) {

                ctx.strokeStyle =
                    `rgba(255, 51, 51, ${0.25 * (1 - distance / 130)})`;

                ctx.lineWidth = 1;

                ctx.beginPath();

                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);

                ctx.stroke();
            }
        }

        // Connect particles to mouse

        if (mouse.x !== null && mouse.y !== null) {

            const dx = particles[a].x - mouse.x;
            const dy = particles[a].y - mouse.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {

                ctx.strokeStyle =
                    `rgba(255, 51, 51, ${0.8 * (1 - distance / mouse.radius)})`;

                ctx.beginPath();

                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(mouse.x, mouse.y);

                ctx.stroke();
            }
        }
    }
}

// Animate continuously

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(function (particle) {
        particle.update();
        particle.draw();
    });

    connectParticles();

    requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    particles.forEach(particle => particle.draw());
    connectParticles();
} else {
    animate();
}
// Rotating 3D energy sphere

const sphere = document.getElementById("sphere");
const sctx = sphere.getContext("2d");

let rotation = 0;
const points = [];
const totalPoints = 1500;

function resizeSphere() {
    sphere.width = sphere.clientWidth;
    sphere.height = sphere.clientHeight;
}

resizeSphere();

window.addEventListener("resize", resizeSphere);

// Generate points on a sphere

for (let i = 0; i < totalPoints; i++) {

    const y = 1 - (i / (totalPoints - 1)) * 2;

    const radius = Math.sqrt(1 - y * y);

    const theta = i * 2.399963;

    points.push({
        x: Math.cos(theta) * radius,
        y: y,
        z: Math.sin(theta) * radius
    });
}

// Draw and rotate the sphere

function animateSphere() {

    sctx.clearRect(0, 0, sphere.width, sphere.height);

    const centerX = sphere.width / 2;
    const centerY = sphere.height / 2;

    const size = Math.min(
        sphere.width,
        sphere.height
    ) * 0.35;

    rotation += 0.008;

    // Red background glow

    const glow = sctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, size * 1.5
    );

    glow.addColorStop(0, "rgba(255, 0, 0, 0.15)");
    glow.addColorStop(1, "rgba(255, 0, 0, 0)");

    sctx.fillStyle = glow;

    sctx.fillRect(
        0, 0, sphere.width, sphere.height
    );

    points.forEach(point => {

        const x =
            point.x * Math.cos(rotation) -
            point.z * Math.sin(rotation);

        const z =
            point.x * Math.sin(rotation) +
            point.z * Math.cos(rotation);

        const perspective = 3 / (3 - z);

        const screenX =
            centerX + x * size * perspective;

        const screenY =
            centerY + point.y * size * perspective;

        const opacity = 0.2 + (z + 1) * 0.4;

        sctx.beginPath();

        sctx.arc(
            screenX,
            screenY,
            1.4 * perspective,
            0,
            Math.PI * 2
        );

        sctx.fillStyle =
            `rgba(255, 40, 40, ${opacity})`;

        sctx.fill();
    });

    if (!window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        requestAnimationFrame(animateSphere);
    }
}

animateSphere();


// Cinematic Scroll Animations

const revealElements = document.querySelectorAll(
    ".section-label, .section-title, .about-text, " +
    ".stat-card, .education-card, .skill-card, " +
    ".learning-title, .tags, .contact-content > h3, " +
    ".contact-content > p, .contact-card"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
            else {
                entry.target.classList.remove("active");
            }
            
        });
    },
    {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    }
);

revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
    revealObserver.observe(element);
});

// Animated Navigation

const navSections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

function updateNavigation() {
    let currentSection = "home";

    navSections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateNavigation);
updateNavigation();


// Glowing Cursor

const cursorGlow = document.createElement("div");
cursorGlow.classList.add("cursor-glow");
document.body.appendChild(cursorGlow);

let glowX = 0;
let glowY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursorGlow.style.opacity = "1";
});

document.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
});

function animateCursorGlow() {
    glowX += (targetX - glowX) * 0.12;
    glowY += (targetY - glowY) * 0.12;

    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";

    requestAnimationFrame(animateCursorGlow);
}

if (window.matchMedia(
    "(hover: hover) and (prefers-reduced-motion: no-preference)"
).matches) {
    animateCursorGlow();
}

// Scroll Progress Bar

const scrollProgress = document.createElement("div");

scrollProgress.classList.add("scroll-progress");

document.body.appendChild(scrollProgress);

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = totalHeight > 0
        ? (scrollTop / totalHeight) * 100
        : 0;

    scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();

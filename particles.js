// ====================================
// Particle Arrays
// ====================================

const flames = [];
const sparks = [];


// ====================================
// Flame Particle
// ====================================

class FlameParticle {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        let speed = 25 + Math.random() * 15;

        let spread = Math.PI / 3;

        let angle = Math.atan2(dirY, dirX);

        angle += (Math.random() - 0.5) * spread;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.size = 30 + Math.random() * 15;

        this.life = 50 + Math.random() * 20;
        this.maxLife = this.life;

        this.noise = Math.random() * 2 * Math.PI;
    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vx *= 0.98;
        this.vy *= 0.98;

        // turbulence
        this.noise += 0.2;

        this.x += Math.cos(this.noise) * 1.5;
        this.y += Math.sin(this.noise) * 1.5;

        this.life--;
    }

    draw() {

        let alpha = this.life / this.maxLife;

        let gradient = ctx.createRadialGradient(
            this.x,
            this.y,
            0,
            this.x,
            this.y,
            this.size
        );

        // White core
        gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);

        // Yellow
        gradient.addColorStop(0.25, `rgba(255,255,120,${alpha})`);

        // Orange
        gradient.addColorStop(0.6, `rgba(255,140,0,${alpha * 0.8})`);

        // Red edge
        gradient.addColorStop(1, `rgba(255,0,0,0)`);

        ctx.save();

        ctx.globalCompositeOperation = "lighter";

        ctx.shadowBlur = 20;
        ctx.shadowColor = "orange";

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );
        ctx.fill();

        ctx.restore();
    }

}


// ====================================
// Spark
// ====================================

class Spark {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        let speed = 10 + Math.random() * 10;

        let angle = Math.random() * Math.PI * 2;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.size = 2 + Math.random() * 3;

        this.life = 20 + Math.random() * 20;
        this.maxLife = this.life;
    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vx *= 0.95;
        this.vy *= 0.95;

        this.life--;
    }

    draw() {

        let alpha = this.life / this.maxLife;

        ctx.save();

        ctx.fillStyle = `rgba(255,220,120,${alpha})`;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }

}


// ====================================
// Create Flames
// ====================================

function createFlames(x, y) {

    for (let i = 0; i < 15; i++) {

        flames.push(new FlameParticle(x, y));

    }

    for (let i = 0; i < 2; i++) {

        sparks.push(new Spark(x, y));

    }

    // Performance cap
    if (flames.length > 2000) {

        flames.splice(0, flames.length - 2000);

    }

    if (sparks.length > 500) {

        sparks.splice(0, sparks.length - 500);

    }

}


// ====================================
// Update Flames
// ====================================

function updateFlames() {

    for (let i = flames.length - 1; i >= 0; i--) {

        flames[i].update();
        flames[i].draw();

        if (flames[i].life <= 0) {

            flames.splice(i, 1);

        }

    }

}


// ====================================
// Update Sparks
// ====================================

function updateSparks() {

    for (let i = sparks.length - 1; i >= 0; i--) {

        sparks[i].update();
        sparks[i].draw();

        if (sparks[i].life <= 0) {

            sparks.splice(i, 1);

        }

    }

}
export default class Particle {
    static spriteSize = 50;
    static spriteColumns = 3;
    static spriteRows = 3;
    static gravity = 500; // pixels per second squared
    static maxBounces = 2;
    static restitution = 0.6;
    static groundMargin = 80;

    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        
        this.image = document.getElementById('gears');
        this.spriteSize = Particle.spriteSize;
        
        this.frameX = Math.floor(Math.random() * Particle.spriteColumns);
        this.frameY = Math.floor(Math.random() * Particle.spriteRows);
        
        this.sizeModifier = Math.random() * 0.5 + 0.5;
        this.size = this.spriteSize * this.sizeModifier;

        this.speedX = Math.random() * 360 - 180;
        this.speedY = Math.random() * -300;

        this.gravity = Particle.gravity;

        this.markForDeletion = false;
        
        this.maxBounces = Particle.maxBounces;
        this.groundMargin = Particle.groundMargin;
        this.restitution = Particle.restitution;
        this.bounced = 0;
    }

    update(deltaTimeSeconds) {
        // Um novo conceito de programação: Semi-implicit Euler
        // O método que acabamos de implementar é conhecido como integração de Euler semi-implícita.
        this.speedY += this.gravity * deltaTimeSeconds;

        this.x += this.speedX * deltaTimeSeconds;
        this.y += this.speedY * deltaTimeSeconds;

        // Bouncing logic
        const groundY = this.game.height - this.groundMargin;
        if (
            this.y + this.size > groundY &&
            this.speedY > 0 &&
            this.bounced < this.maxBounces
        ) {
            this.y = groundY - this.size;
            this.speedY *= -this.restitution;
            this.bounced++;
        }

        // Mark for deletion if out of bounds
        if (
            this.y > this.game.height ||
            this.x + this.size < 0 ||
            this.x > this.game.width
        ) {
            this.markForDeletion = true;
        }
    }

    draw(context) {
        context.drawImage(
            this.image,
            this.frameX * this.spriteSize,
            this.frameY * this.spriteSize,
            this.spriteSize,
            this.spriteSize,
            this.x,
            this.y,
            this.size,
            this.size
        );
    }
}
export default class Particle {
    static spriteSize = 50;
    static spriteColumns = 3;
    static spriteRows = 3;
    static gravity = 500; // pixels per second squared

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
    }

    update(deltaTimeSeconds) {
        // Um novo conceito de programação: Semi-implicit Euler
        // O método que acabamos de implementar é conhecido como integração de Euler semi-implícita.
        this.speedY += this.gravity * deltaTimeSeconds;

        this.x += this.speedX * deltaTimeSeconds;
        this.y += this.speedY * deltaTimeSeconds;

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
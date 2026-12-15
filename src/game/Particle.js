export default class Particle {
    static spriteSize = 50;
    static spriteColumns = 3;
    static spriteRows = 3;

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

        this.markedForDeletion = false;
    }

    update(deltaTimeSeconds) {
        this.x += this.speedX * deltaTimeSeconds;
        this.y += this.speedY * deltaTimeSeconds;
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
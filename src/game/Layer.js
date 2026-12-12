export default class Layer {
    constructor(game, image, speedModifier) {
        this.game = game;
        this.image = image;
        this.speedModifier = speedModifier; // pixels por segundo
        this.width = 1768;
        this.height = 500;
        this.x = 0;
        this.y = 0;
    }

    update(deltaTimeSeconds) {
        this.x -= this.game.speed * this.speedModifier * deltaTimeSeconds * 60;

        if (this.x <= -this.width) {
            this.x += this.width;
        }
    }

    draw(context) {
        context.drawImage(this.image, this.x, this.y);
        context.drawImage(this.image, this.x + this.width, this.y);
    }
}
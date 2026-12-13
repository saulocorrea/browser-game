import Enemy from './Enemy.js';

export default class LuckyFish extends Enemy {
    constructor(game) {
        super(game);

        this.width = 99;
        this.height = 95;
        this.y = Math.random() * (this.game.height - this.height);
        this.image = document.getElementById('lucky');
        this.frameY = Math.floor(Math.random() * 2);
        this.maxFrame = 38;
        this.lives = 3;
        this.score = 15;
        this.type = 'lucky';
    }

    draw(context) {
        context.fillStyle = 'yellow';
        super.draw(context);
    }
}
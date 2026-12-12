
export default class LuckyFish extends Enemy {
    constructor(game) {
        super(game);

        this.width = 99;
        this.height = 95;
        this.image = document.getElementById('lucky');
        this.frameY = Math.floor(Math.random() * 2);
        this.maxframe = 38;
        this.live = 3;
        this.score = 15;
        this.type = 'lucky';
    }
}
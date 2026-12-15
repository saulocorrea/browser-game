export default class UI {
    static fontSize = 25;
    static fontFamily = 'Bangers, Helvetica, sans-serif';
    static ammunitionBar = {
        x: 20,
        y: 50,
        width: 10,
        height: 10,
        color: 'yellow',
        powerUpColor: '#38bdf8',
        backgroundColor: 'gray'
    };
    static fontColor = 'white';
    static shadowColor = 'black';
    static shadowOffsetX = 2;
    static shadowOffsetY = 2;
    static shadowBlur = 0;

    constructor(game) {
        this.game = game;
        this.fontSize = UI.fontSize;
        this.fontFamily = UI.fontFamily;
        this.ammunitionBar = UI.ammunitionBar;
    }

    draw(context) {
        context.save();

        context.shadowColor = UI.shadowColor;
        context.shadowOffsetX = UI.shadowOffsetX;
        context.shadowOffsetY = UI.shadowOffsetY;
        context.shadowBlur = UI.shadowBlur;

        this.drawAmmunitionBar(context);
        this.drawTimer(context);
        this.drawScore(context);

        context.restore();
    }

    drawAmmunitionBar(context) {
        context.fillStyle = UI.fontColor;
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.fillText('AMMUNITION', 20, 40);

        context.fillStyle = this.ammunitionBar.backgroundColor;

        context.fillRect(
            this.ammunitionBar.x,
            this.ammunitionBar.y,
            this.ammunitionBar.width * this.game.maxAmmunition,
            this.ammunitionBar.height);

        context.fillStyle = this.game.player.powerUpEnabled
            ? this.ammunitionBar.powerUpColor
            : this.ammunitionBar.color;

        for (let i = 0; i < this.game.ammunition; i++) {
            context.fillRect(
                this.ammunitionBar.x + this.ammunitionBar.width * i,
                this.ammunitionBar.y,
                this.ammunitionBar.width,
                this.ammunitionBar.height);
        }
    }

    drawScore(context) {
        context.save();

        context.fillStyle = UI.fontColor;
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.fillText('SCORE: ' + this.game.score, 20, 90);
        if (this.game.gameOver) {
            context.textAlign = 'center';
            context.fillStyle = 'white';
            context.font = '50px ' + this.fontFamily;

            context.shadowColor = UI.shadowColor;
            context.shadowOffsetX = 4;
            context.shadowOffsetY = 4;
            context.shadowBlur = 0;
            
            const message = this.game.score >= this.game.winningScore
                ? 'YOU WIN!'
                : 'YOU LOSE!';

            context.fillText(
                message, 
                this.game.width / 2, 
                this.game.height / 2
            );
        }

        context.restore();
    }

    drawTimer(context) {
        context.fillStyle = UI.fontColor;
        context.font = this.fontSize + 'px ' + this.fontFamily;
        const timeLeft = Math.max(0, this.game.gameTimerLimit - this.game.gameTimer);
        context.fillText('TIME: ' + timeLeft.toFixed(1), 20, 120);
    }
}

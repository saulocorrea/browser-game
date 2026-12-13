import Projectile from './Projectile.js';

export default class Player {
    static fillStyle = 'black';
    static width = 120;
    static height = 190;
    static x = 20;
    static y = 100;
    static speed = 200;
    static powerUpEnabled = false;
    static powerUpTimer = 0;
    static powerUpLimit = 10; // 10 seconds
    static shootInterval = 0.15; // 0.15 seconds
    static shootTimer = 0;

    constructor(game) {
        this.game = game;
        this.width = Player.width;
        this.height = Player.height;
        this.x = Player.x;
        this.y = Player.y;
        this.speedX = 0;
        this.speedY = 0;
        this.speed = Player.speed;
        this.projectiles = [];
        this.sizeX = this.game.width - this.width;
        this.sizeY = this.game.height - this.height;
        this.image = document.getElementById('player');
        this.frameX = 0;
        this.frameY = 0;
        this.maxFrame = 37;
        this.fps = 60;
        this.frameInterval = 1 / this.fps;
        this.frameTimer = 0;
        this.powerUpEnabled = Player.powerUpEnabled;
        this.powerUpTimer = Player.powerUpTimer;
        this.powerUpLimit = Player.powerUpLimit;
        this.shootInterval = Player.shootInterval;
        this.shootTimer = Player.shootTimer;
    }

    update(deltaTimeSeconds) {
        this.speedX = 0;
        this.speedY = 0;

        const keys = this.game.inputHandler.keys;

        if (keys.includes('ArrowUp')) {
            this.speedY = -this.speed;
        }
        if (keys.includes('ArrowDown')) {
            this.speedY = this.speed;
        }
        if (keys.includes('ArrowLeft')) {
            this.speedX = -this.speed;
        }
        if (keys.includes('ArrowRight')) {
            this.speedX = this.speed;
        }
        if (keys.includes('d')) {
            this.game.debug = !this.game.debug;
            keys.splice(keys.indexOf('d'), 1);
        }

        this.x += this.speedX * deltaTimeSeconds;
        this.y += this.speedY * deltaTimeSeconds;

        if (this.x < 0) this.x = 0;
        if (this.x > this.sizeX) this.x = this.sizeX;
        if (this.y < 0) this.y = 0;
        if (this.y > this.sizeY) this.y = this.sizeY;

        // Shooting cooldown management
        this.shootTimer -= deltaTimeSeconds;

        if (keys.includes(' ')) {
            if (this.shootTimer < 1e-9) {
                this.shootTop();
            
                if (this.powerUpEnabled) {
                    this.shootDown();
                }

                this.shootTimer += this.shootInterval;
            }
        } else {
            this.shootTimer = Math.max(0, this.shootTimer);
        }

        this.projectiles.forEach(projectile => projectile.update(deltaTimeSeconds));
        this.projectiles = this.projectiles.filter(projectile => !projectile.markForDeletion);

        //sprite animation
        this.frameTimer += deltaTimeSeconds;

        while (this.frameTimer >= this.frameInterval) {
            this.frameTimer -= this.frameInterval;
            
            if (this.frameX < this.maxFrame) {
                this.frameX++;
            } else {
                this.frameX = 0;
            }
        }

        // Power-up management
        if (this.powerUpEnabled) {
            this.powerUpTimer += deltaTimeSeconds;
            if (this.powerUpTimer >= this.powerUpLimit) {
                this.powerUpEnabled = false;
                this.powerUpTimer = 0;
                this.frameY = 0;
            }
        }
    }

    draw(context) {
        context.fillStyle = Player.fillStyle;
        
        if (this.game.debug) {
            context.strokeRect(this.x, this.y, this.width, this.height);
        }
        
        context.drawImage(
            this.image, 
            this.frameX * this.width, 
            this.frameY * this.height, 
            this.width, 
            this.height, 
            this.x, 
            this.y, 
            this.width, 
            this.height);
        
        this.projectiles.forEach(projectile => projectile.draw(context));
    }

    shootTop() {
        if (this.game.ammunition > 0) {
            this.projectiles.push(new Projectile(this.game, this.x + 80, this.y + 40));
            this.game.ammunition--;
        }
    }

    shootDown() {
        if (this.game.ammunition > 0) {
            this.projectiles.push(new Projectile(this.game, this.x + 80, this.y + 175));
            this.game.ammunition--;
        }
    }

    enterPowerUp() {
        this.powerUpEnabled = true;
        this.powerUpTimer = 0;
        this.frameY = 1;
        this.game.ammunition = this.game.maxAmmunition;
    }
}
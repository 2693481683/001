import { Fish } from './Fish.js';
import { Utils } from './utils.js';
import { GameConfig } from './config.js';

export class PlayerFish extends Fish {
    constructor(options) {
        super({
            x: options.x,
            y: options.y,
            size: GameConfig.player.initialSize,
            speed: GameConfig.player.initialSpeed,
            direction: 1,
            color: GameConfig.player.color
        });
        
        this.targetX = options.x;
        this.targetY = options.y;
        this.isPlayer = true;
    }
    
    update(targetX, targetY, canvasWidth, canvasHeight) {
        this.targetX = targetX;
        this.targetY = targetY;
        
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const distance = Utils.distance(this.x, this.y, targetX, targetY);
        
        if (distance > 5) {
            const moveX = (dx / distance) * this.speed;
            const moveY = (dy / distance) * this.speed;
            
            this.velocityX = moveX;
            this.velocityY = moveY;
            
            this.x += moveX;
            this.y += moveY;
            
            if (dx > 0) {
                this.direction = 1;
            } else if (dx < 0) {
                this.direction = -1;
            }
        }
        
        this.keepWithinBounds(canvasWidth, canvasHeight);
    }
    
    grow(amount) {
        this.size += amount;
        this.speed = Math.max(
            GameConfig.player.minSpeed,
            GameConfig.player.initialSpeed - (this.size - GameConfig.player.initialSize) * GameConfig.growth.speedDecreasePerSize
        );
    }
    
    drawEye(ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(this.size * 0.4, -this.size * 0.1, this.size * 0.1, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(this.size * 0.45, -this.size * 0.1, this.size * 0.05, 0, Math.PI * 2);
        ctx.fill();
    }
    
    getLevel() {
        return Math.floor(this.size / GameConfig.growth.levelUpSizeThreshold) + 1;
    }
}

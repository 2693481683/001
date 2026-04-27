import { Fish } from './Fish.js';
import { Utils } from './utils.js';
import { GameConfig } from './config.js';

export class EnemyFish extends Fish {
    constructor(options) {
        super({
            x: options.x,
            y: options.y,
            size: options.size,
            speed: options.speed || Utils.random(GameConfig.enemy.minSpeed, GameConfig.enemy.maxSpeed),
            direction: options.direction || 1,
            color: options.color || Utils.randomFromArray(GameConfig.colors)
        });
        
        this.changeDirectionTime = Utils.random(
            GameConfig.enemy.directionChangeMin,
            GameConfig.enemy.directionChangeMax
        );
        this.directionTimer = 0;
        this.canvasWidth = options.canvasWidth;
        this.canvasHeight = options.canvasHeight;
    }
    
    static createWithPlayerReference(canvasWidth, canvasHeight, playerSize) {
        const position = Utils.getRandomSpawnPosition(canvasWidth, canvasHeight);
        const targetPosition = Utils.getRandomTargetPosition(canvasWidth, canvasHeight);
        
        const minSize = Math.max(15, playerSize * GameConfig.enemy.minSizeRatio);
        const maxSize = playerSize * GameConfig.enemy.maxSizeRatio;
        const size = Utils.random(minSize, maxSize);
        
        const angle = Utils.angle(position.x, position.y, targetPosition.x, targetPosition.y);
        const speed = Utils.random(GameConfig.enemy.minSpeed, GameConfig.enemy.maxSpeed);
        
        return new EnemyFish({
            x: position.x,
            y: position.y,
            size: size,
            speed: speed,
            direction: Utils.getDirectionFromAngle(angle),
            color: Utils.randomFromArray(GameConfig.colors),
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            canvasWidth: canvasWidth,
            canvasHeight: canvasHeight
        });
    }
    
    update() {
        this.directionTimer++;
        
        if (this.directionTimer >= this.changeDirectionTime) {
            this.changeDirection();
        }
        
        super.update();
        this.handleBoundaryCollision();
        this.keepWithinBounds(this.canvasWidth, this.canvasHeight);
    }
    
    changeDirection() {
        this.directionTimer = 0;
        this.changeDirectionTime = Utils.random(
            GameConfig.enemy.directionChangeMin,
            GameConfig.enemy.directionChangeMax
        );
        
        const angle = Math.random() * Math.PI * 2;
        this.velocityX = Math.cos(angle) * this.speed;
        this.velocityY = Math.sin(angle) * this.speed;
        this.direction = Utils.getDirectionFromAngle(angle);
    }
    
    handleBoundaryCollision() {
        if (this.x < this.size || this.x > this.canvasWidth - this.size) {
            this.velocityX *= -1;
            this.direction *= -1;
        }
        if (this.y < this.size || this.y > this.canvasHeight - this.size) {
            this.velocityY *= -1;
        }
    }
    
    pushAway(directionX, directionY, strength) {
        this.velocityX = directionX * strength * GameConfig.collision.enemyVelocityMultiplier;
        this.velocityY = directionY * strength * GameConfig.collision.enemyVelocityMultiplier;
        this.direction = this.velocityX > 0 ? 1 : -1;
    }
}

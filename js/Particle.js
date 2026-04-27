import { GameConfig } from './config.js';

export class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = GameConfig.particle.minSize + Math.random() * (GameConfig.particle.maxSize - GameConfig.particle.minSize);
        this.color = color;
        this.velocityX = (Math.random() - 0.5) * GameConfig.particle.maxVelocity;
        this.velocityY = (Math.random() - 0.5) * GameConfig.particle.maxVelocity;
        this.life = GameConfig.particle.life;
        this.initialLife = this.life;
    }
    
    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.life--;
        this.size *= GameConfig.particle.decayRate;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life / this.initialLife;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    
    isAlive() {
        return this.life > 0 && this.size >= 0.5;
    }
    
    static createExplosion(x, y, color, count = GameConfig.particle.count) {
        const particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(x, y, color));
        }
        return particles;
    }
}

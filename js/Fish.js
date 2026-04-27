import { Utils } from './utils.js';

export class Fish {
    constructor(options) {
        this.x = options.x || 0;
        this.y = options.y || 0;
        this.size = options.size || 30;
        this.speed = options.speed || 3;
        this.direction = options.direction || 1;
        this.color = options.color || '#FFD700';
        this.velocityX = options.velocityX || 0;
        this.velocityY = options.velocityY || 0;
    }
    
    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.direction, 1);
        
        this.drawBody(ctx);
        this.drawTail(ctx);
        this.drawFins(ctx);
        this.drawEye(ctx);
        this.drawHighlight(ctx);
        
        ctx.restore();
    }
    
    drawBody(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.8, this.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawTail(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.6, 0);
        ctx.lineTo(-this.size * 1.2, -this.size * 0.4);
        ctx.lineTo(-this.size * 1.2, this.size * 0.4);
        ctx.closePath();
        ctx.fill();
    }
    
    drawFins(ctx) {
        ctx.fillStyle = this.color;
        
        ctx.beginPath();
        ctx.moveTo(0, -this.size * 0.3);
        ctx.lineTo(this.size * 0.3, -this.size * 0.6);
        ctx.lineTo(this.size * 0.6, -this.size * 0.3);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(0, this.size * 0.3);
        ctx.lineTo(this.size * 0.3, this.size * 0.6);
        ctx.lineTo(this.size * 0.6, this.size * 0.3);
        ctx.closePath();
        ctx.fill();
    }
    
    drawEye(ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(this.size * 0.4, -this.size * 0.1, this.size * 0.1, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawHighlight(ctx) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.ellipse(
            this.size * 0.2, -this.size * 0.2,
            this.size * 0.3, this.size * 0.15,
            -0.3, 0, Math.PI * 2
        );
        ctx.fill();
    }
    
    keepWithinBounds(canvasWidth, canvasHeight) {
        this.x = Utils.clamp(this.x, this.size, canvasWidth - this.size);
        this.y = Utils.clamp(this.y, this.size, canvasHeight - this.size);
    }
    
    checkCollisionWith(other) {
        const dx = this.x - other.x;
        const dy = this.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < (this.size + other.size) * 0.6;
    }
}

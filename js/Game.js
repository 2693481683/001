import { PlayerFish } from './PlayerFish.js';
import { EnemyFish } from './EnemyFish.js';
import { Particle } from './Particle.js';
import { Utils } from './utils.js';
import { GameConfig } from './config.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        
        this.gameRunning = false;
        this.score = 0;
        this.level = 1;
        
        this.player = null;
        this.enemies = [];
        this.particles = [];
        
        this.mouseX = this.canvas.width / 2;
        this.mouseY = this.canvas.height / 2;
        
        this.setupEventListeners();
        this.animateBackground();
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => this.resizeCanvas());
        
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });
        
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rect = this.canvas.getBoundingClientRect();
            const touch = e.touches[0];
            this.mouseX = touch.clientX - rect.left;
            this.mouseY = touch.clientY - rect.top;
        }, { passive: false });
        
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('restartBtn').addEventListener('click', () => this.start());
    }
    
    start() {
        this.gameRunning = true;
        this.score = 0;
        this.level = 1;
        this.enemies = [];
        this.particles = [];
        
        document.getElementById('startScreen').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.add('hidden');
        document.getElementById('gameUI').classList.remove('hidden');
        
        this.updateUI();
        
        this.player = new PlayerFish({
            x: this.canvas.width / 2,
            y: this.canvas.height / 2
        });
        
        this.spawnInitialEnemies();
        this.gameLoop();
    }
    
    spawnInitialEnemies() {
        for (let i = 0; i < GameConfig.spawn.initialEnemyCount; i++) {
            this.spawnEnemy();
        }
    }
    
    spawnEnemy() {
        const playerSize = this.player ? this.player.size : GameConfig.player.initialSize;
        const enemy = EnemyFish.createWithPlayerReference(
            this.canvas.width,
            this.canvas.height,
            playerSize
        );
        this.enemies.push(enemy);
    }
    
    update() {
        this.updatePlayer();
        this.updateEnemies();
        this.updateParticles();
    }
    
    updatePlayer() {
        if (this.player) {
            this.player.update(
                this.mouseX,
                this.mouseY,
                this.canvas.width,
                this.canvas.height
            );
        }
    }
    
    updateEnemies() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            enemy.update();
            
            if (this.player.checkCollisionWith(enemy)) {
                this.handleCollision(i, enemy);
            }
        }
        
        const maxEnemies = GameConfig.spawn.baseEnemyCount + this.level * GameConfig.spawn.enemiesPerLevel;
        if (this.enemies.length < maxEnemies) {
            this.spawnEnemy();
        }
    }
    
    handleCollision(index, enemy) {
        const eatThreshold = this.player.size * GameConfig.collision.eatThreshold;
        const dangerThreshold = this.player.size * GameConfig.collision.dangerThreshold;
        
        if (enemy.size < eatThreshold) {
            this.eatEnemy(index, enemy);
        } else if (enemy.size > dangerThreshold) {
            this.gameOver();
        } else {
            this.handleCollisionPushback(enemy);
        }
    }
    
    handleCollisionPushback(enemy) {
        const dx = this.player.x - enemy.x;
        const dy = this.player.y - enemy.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 1) return;
        
        const pushStrength = GameConfig.collision.pushStrength;
        const playerPushX = (dx / distance) * pushStrength;
        const playerPushY = (dy / distance) * pushStrength;
        const enemyPushX = -(dx / distance);
        const enemyPushY = -(dy / distance);
        
        this.player.x += playerPushX;
        this.player.y += playerPushY;
        enemy.pushAway(enemyPushX, enemyPushY, pushStrength);
        
        this.player.keepWithinBounds(this.canvas.width, this.canvas.height);
    }
    
    eatEnemy(index, enemy) {
        const newParticles = Particle.createExplosion(enemy.x, enemy.y, enemy.color);
        this.particles.push(...newParticles);
        
        this.enemies.splice(index, 1);
        this.score += Math.floor(enemy.size);
        
        const growthAmount = enemy.size * GameConfig.growth.growthFactor;
        this.player.grow(growthAmount);
        
        const newLevel = this.player.getLevel();
        if (newLevel > this.level) {
            this.level = newLevel;
            for (let i = 0; i < 5; i++) {
                this.spawnEnemy();
            }
        }
        
        this.updateUI();
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            particle.update();
            
            if (!particle.isAlive()) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    draw() {
        this.drawBackground();
        this.drawParticles();
        this.drawEnemies();
        this.drawPlayer();
    }
    
    drawBackground() {
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, GameConfig.background.gradient.top);
        gradient.addColorStop(1, GameConfig.background.gradient.bottom);
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = `rgba(255, 255, 255, ${GameConfig.background.bubbleAlpha})`;
        for (let i = 0; i < GameConfig.background.bubbleCount; i++) {
            const x = (Date.now() / 100 + i * 100) % (this.canvas.width + 100) - 50;
            const y = (Math.sin(Date.now() / 1000 + i) * 50 + i * 80) % this.canvas.height;
            const radius = 20 + Math.sin(Date.now() / 500 + i * 2) * 10;
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    
    drawParticles() {
        for (const particle of this.particles) {
            particle.draw(this.ctx);
        }
    }
    
    drawEnemies() {
        for (const enemy of this.enemies) {
            enemy.draw(this.ctx);
        }
    }
    
    drawPlayer() {
        if (this.player) {
            this.player.draw(this.ctx);
        }
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.draw();
        this.update();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    animateBackground() {
        if (!this.gameRunning) {
            this.drawBackground();
            requestAnimationFrame(() => this.animateBackground());
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        document.getElementById('gameUI').classList.add('hidden');
        document.getElementById('gameOverScreen').classList.remove('hidden');
        document.getElementById('finalScore').textContent = this.score;
    }
}

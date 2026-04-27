export const GameConfig = {
    player: {
        initialSize: 30,
        initialSpeed: 3,
        minSpeed: 1.5,
        color: '#FFD700'
    },
    
    enemy: {
        minSizeRatio: 0.5,
        maxSizeRatio: 2.5,
        minSpeed: 0.5,
        maxSpeed: 2,
        directionChangeMin: 50,
        directionChangeMax: 150
    },
    
    collision: {
        eatThreshold: 0.8,
        dangerThreshold: 1.2,
        distanceMultiplier: 0.6,
        pushStrength: 5,
        enemyVelocityMultiplier: 0.3
    },
    
    growth: {
        growthFactor: 0.05,
        speedDecreasePerSize: 0.01,
        levelUpSizeThreshold: 50
    },
    
    particle: {
        count: 10,
        minSize: 2,
        maxSize: 10,
        maxVelocity: 4,
        life: 30,
        decayRate: 0.95
    },
    
    spawn: {
        initialEnemyCount: 5,
        baseEnemyCount: 8,
        enemiesPerLevel: 2
    },
    
    background: {
        gradient: {
            top: '#00b4db',
            bottom: '#0083b0'
        },
        bubbleCount: 10,
        bubbleAlpha: 0.1
    },
    
    colors: [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
        '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
        '#BB8FCE', '#85C1E9', '#F8B739', '#ED303C'
    ]
};

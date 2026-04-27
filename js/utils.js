export class Utils {
    static random(min, max) {
        return min + Math.random() * (max - min);
    }
    
    static randomInt(min, max) {
        return Math.floor(this.random(min, max + 1));
    }
    
    static randomFromArray(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
    
    static clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }
    
    static distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    static angle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    }
    
    static getDirectionFromAngle(angle) {
        return angle < Math.PI / 2 && angle > -Math.PI / 2 ? 1 : -1;
    }
    
    static getRandomSpawnPosition(canvasWidth, canvasHeight, padding = 50) {
        const side = Math.floor(Math.random() * 4);
        let x, y;
        
        switch (side) {
            case 0:
                x = Math.random() * canvasWidth;
                y = -padding;
                break;
            case 1:
                x = canvasWidth + padding;
                y = Math.random() * canvasHeight;
                break;
            case 2:
                x = Math.random() * canvasWidth;
                y = canvasHeight + padding;
                break;
            case 3:
                x = -padding;
                y = Math.random() * canvasHeight;
                break;
        }
        
        return { x, y };
    }
    
    static getRandomTargetPosition(canvasWidth, canvasHeight) {
        return {
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight
        };
    }
    
    static lerp(start, end, t) {
        return start + (end - start) * t;
    }
    
    static map(value, inMin, inMax, outMin, outMax) {
        return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
    }
}

import type { Wall } from "./wall";

export class Circle {
    posX: number;
    posY: number;
    radius: number;
    ctx: CanvasRenderingContext2D;
    startAngle: number;
    endAngle: number;
    speed: {x: number, y: number};

    constructor(posX: number, posY: number, radius: number, ctx: CanvasRenderingContext2D) {
        this.posX = posX;
        this.posY = posY;
        this.radius = radius;
        this.ctx = ctx;

        this.startAngle = 0.5 * Math.PI;
        this.endAngle = 2 * Math.PI;
        this.speed = {x: 2, y: 2};
    }

    draw() {
        this.ctx.strokeStyle = "red";
        this.ctx.beginPath();
        this.ctx.arc(this.posX, this.posY, this.radius, this.startAngle, this.endAngle)
        this.ctx.stroke();
    }

    move() {
        this.posX += this.speed.x;
        this.posY += this.speed.y;
    }

    checkForContact(walls: Wall[]) {
        walls.forEach(wall => {
            let xDistance = -1;
            let yDistance = -1;
            xDistance = this.posX - wall.posX;
            yDistance = this.posY - wall.posY;

            if (wall.posX > this.posX) xDistance += this.radius;
            else if (wall.posY > this.posY) yDistance += this.radius;
            if (wall.posX < this.posX) xDistance -= this.radius;
            else if (wall.posY < this.posY) yDistance -= this.radius;

            console.log(xDistance);
            

            if (xDistance == 0) this.speed.x *= -1;
            else if (yDistance == 0) this.speed.y *= -1;
        });
    }

    rotate() {
        this.startAngle += Math.PI / 64;
        this.endAngle += Math.PI / 64;
    }
}
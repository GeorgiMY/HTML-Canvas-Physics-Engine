export class Wall {
    posX: number;
    posY: number;
    width: number;
    height: number;
    ctx: CanvasRenderingContext2D;
    
    constructor(posX: number, posY: number, width: number, height:number, ctx: CanvasRenderingContext2D) {
        this.posX = posX;
        this.posY = posY;
        this.width = width;
        this.height = height;
        this.ctx = ctx;
    }

    draw() {
        this.ctx.fillStyle = "red";
        this.ctx.fillRect(this.posX, this.posY, this.width, this.height);
    }
}
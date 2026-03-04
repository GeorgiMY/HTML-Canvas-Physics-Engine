import { Circle } from "./circle";
import { Wall } from "./wall";

console.log("Starting main script");

const canvas = document.getElementsByTagName("canvas")[0];

if (!canvas) throw new Error("Missing the canvas");

const ctx = canvas.getContext("2d")!;

if (!ctx) throw new Error("the context identifier is not supported, or the canvas has already been set to a different context mode.");

let myCircle = new Circle(100, 100, 50, ctx);
let topWall = new Wall(0, 0, canvas.width, 0, ctx);
let leftWall = new Wall(0, 0, 0, canvas.height, ctx);
let rightWall = new Wall(canvas.width, 0, 0, canvas.height, ctx);
let bottomWall = new Wall(0, canvas.height, canvas.width, 0, ctx);

let walls: Wall[] = [topWall, leftWall, rightWall, bottomWall];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  myCircle.draw();
  myCircle.move();
  myCircle.rotate();
  myCircle.checkForContact(walls);
  
  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);
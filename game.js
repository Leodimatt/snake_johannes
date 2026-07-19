import { drawLine } from "./utils.js";
export default class Game {
	constructor(ctx, height, width) {
		this.ctx = ctx;
		this.height = height;
		this.width = width;
		this.rectSize = 0;
		this.speedX = 0;
		this.speedY = 0;
		this.snake = [1, 1];
	}

	changeDirection(e) {
		switch (e.code) {
			case "w":
				this.speedX = 0;
				this.speedY = -1;
				break;
			case "s":
				this.speedX = 0;
				this.speedY = 1;
				break;
			case "a":
				this.speedX = -1;
				this.speedY = 0;
				break;
			case "d":
				this.speedX = 1;
				this.speedY = 0;
				break;
		}
	}

	drawGrid(steps) {
		this.rectSize = this.height / steps;
		for (let i = 0; i <= steps; i++) {
			drawLine(
				this.ctx,
				(this.width / steps) * i,
				0,
				(this.width / steps) * i,
				this.height,
			);
			drawLine(
				this.ctx,
				0,
				(this.height / steps) * i,
				this.width,
				(this.height / steps) * i,
			);
		}
	}
	rect(posX, posY, color = "black") {
		this.ctx.fillStyle = color;
		this.ctx.fillRect(
			(posX - 1) * this.rectSize,
			(posY - 1) * this.rectSize,
			this.rectSize,
			this.rectSize,
		);
	}
	gameLoop() {
		this.ctx.clearRect(0, 0, this.width, this.height);
		this.drawGrid(15);
		this.snake[0] += this.speedX;
		this.snake[1] += this.speedY;
		this.rect(this.snake[0], this.snake[1]);
		console.log({
			speedX: this.speedX,
			speedY: this.speedY,
			snake: this.snake,
		});
	}
}

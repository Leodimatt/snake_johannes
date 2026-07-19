import Game from "./game.js";
window.onload = () => {
	const canvas = document.getElementById("game");
	const ctx = canvas.getContext("2d");
	const { height, width } = canvas;

	const game = new Game(ctx, height, width);
	game.drawGrid(15);
	document.addEventListener("keydown", (e) => game.changeDirection(e));

	setInterval(() => game.gameLoop(), 300);
};

/* function drawShapes() {
	ctx.beginPath();
	ctx.arc(width * 0.25, height * 0.5, 25, Math.PI / 180, Math.PI);
	ctx.stroke();
}
drawShapes();

function drawText() {
	ctx.font = "20px Arial";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";

	ctx.fillText("oben links", 10, 10);

	ctx.textAlign = "right";
	ctx.fillText("oben rechts", width - 10, 10);

	ctx.textBaseline = "bottom";
	ctx.textAlign = "left";
	ctx.fillText("unten links", 10, height - 10);

	ctx.textAlign = "right";
	ctx.fillText("unten rechts", width - 10, height - 10);
}
drawText(); */

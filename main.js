function draw() {
    const canvas = document.getElementById("canvas");
    if (canvas.getContext) {
        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "purple";
        ctx.strokeStyle = "purple";

        // 1) Rectángulos con clearRect y strokeRect
        ctx.fillRect(25, 25, 100, 100);
        ctx.clearRect(45, 45, 60, 60);
        ctx.strokeRect(50, 50, 50, 50);

        // 2) Figura con líneas
        ctx.beginPath();
        ctx.moveTo(75, 50);
        ctx.lineTo(100, 75);
        ctx.lineTo(100, 25);
        ctx.fill();

        // 3) Cara feliz
        ctx.beginPath();
        ctx.arc(200, 75, 50, 0, Math.PI * 2, true); // Círculo externo
        ctx.moveTo(235, 75);
        ctx.arc(200, 75, 35, 0, Math.PI, false); // Boca
        ctx.moveTo(190, 65);
        ctx.arc(185, 65, 5, 0, Math.PI * 2, true); // Ojo izquierdo
        ctx.moveTo(215, 65);
        ctx.arc(210, 65, 5, 0, Math.PI * 2, true); // Ojo derecho
        ctx.stroke();

        // 4) Triángulos
        ctx.beginPath();
        ctx.moveTo(25, 200);
        ctx.lineTo(105, 200);
        ctx.lineTo(25, 280);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(125, 300);
        ctx.lineTo(125, 220);
        ctx.lineTo(45, 300);
        ctx.closePath();
        ctx.stroke();

        // 5) Arcos distribuidos en cuadrícula
        for (let i = 0; i < 4; i++) {
          for (let j = 0; j < 3; j++) {
            ctx.beginPath();
            const x = 200 + j * 60;
            const y = 200 + i * 60;
            const radius = 20;
            const startAngle = 0;
            const endAngle = Math.PI + (Math.PI * j) / 2;
            const counterclockwise = i % 2 !== 0;
            ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise);
            if (i > 1) {
              ctx.fill();
            } else {
              ctx.stroke();
            }
          }
        }

        // 6) Figuras complejas con roundedRect y curvas
        roundedRect(ctx, 300, 20, 150, 150, 15);
        roundedRect(ctx, 307, 27, 150, 150, 9);
        roundedRect(ctx, 341, 61, 49, 33, 10);
        roundedRect(ctx, 341, 127, 49, 16, 6);
        roundedRect(ctx, 423, 61, 49, 33, 10);
        roundedRect(ctx, 423, 127, 25, 49, 10);

        ctx.beginPath();
        ctx.arc(325, 45, 13, Math.PI / 7, -Math.PI / 7, false);
        ctx.lineTo(319, 45);
        ctx.fill();

        for (let i = 0; i < 8; i++) {
          ctx.fillRect(339 + i * 16, 43, 4, 4);
        }

        for (let i = 0; i < 6; i++) {
          ctx.fillRect(403, 59 + i * 16, 4, 4);
        }

        for (let i = 0; i < 8; i++) {
          ctx.fillRect(339 + i * 16, 107, 4, 4);
        }

        ctx.beginPath();
        ctx.moveTo(371, 124);
        ctx.lineTo(371, 110);
        ctx.bezierCurveTo(371, 102, 377, 96, 385, 96);
        ctx.bezierCurveTo(393, 96, 399, 102, 399, 110);
        ctx.lineTo(399, 124);
        ctx.lineTo(394.333, 119.333);
        ctx.lineTo(389.666, 124);
        ctx.lineTo(385, 119.333);
        ctx.lineTo(380.333, 124);
        ctx.lineTo(375.666, 119.333);
        ctx.lineTo(371, 124);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(379, 104);
        ctx.bezierCurveTo(376, 104, 375, 107, 375, 109);
        ctx.bezierCurveTo(375, 111, 376, 114, 379, 114);
        ctx.bezierCurveTo(382, 114, 383, 111, 383, 109);
        ctx.bezierCurveTo(383, 107, 382, 104, 379, 104);
        ctx.moveTo(391, 104);
        ctx.bezierCurveTo(388, 104, 387, 107, 387, 109);
        ctx.bezierCurveTo(387, 111, 388, 114, 391, 114);
        ctx.bezierCurveTo(394, 114, 395, 111, 395, 109);
        ctx.bezierCurveTo(395, 107, 394, 104, 391, 104);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(389, 110, 2, 0, Math.PI * 2, true);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(377, 110, 2, 0, Math.PI * 2, true);
        ctx.fill();
    }
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}
draw();

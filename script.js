const ball = document.getElementById("ball");
const hole = document.getElementById("hole");
const resetBtn = document.getElementById("resetBtn");

let isDragging = false;
let startX, startY;
let velocityX = 0;
let velocityY = 0;

ball.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener("mousemove", (e) => {
    if (isDragging) {
        let dx = e.clientX - startX;
        let dy = e.clientY - startY;

        ball.style.transform = `translate(${dx}px, ${dy}px)`; 
    }
});

document.addEventListener("mouseup", (e) => {
    if (isDragging) {
        isDragging = false;

        let dx = e.clientX - startX;
        let dy = e.clientY - startY;

        velocityX = -dx * 0.05;  
        velocityY = -dy * 0.05;

        ball.style.transform = "translate(0,0)";

        moveBall();
    }
});

function moveBall() {
    let x = ball.offsetLeft;
    let y = ball.offsetTop;

    const moveInterval = setInterval(() => {
        x += velocityX;
        y += velocityY;

        ball.style.left = x + "px";
        ball.style.top = y + "px";

        velocityX *= 0.95; 
        velocityY *= 0.95;

        if (Math.hypot(
            x - hole.offsetLeft,
            y - hole.offsetTop
        ) < 20) {
            clearInterval(moveInterval);
            alert(" You scored!");
        }

        if (Math.abs(velocityX) < 0.2 && Math.abs(velocityY) < 0.2) {
            clearInterval(moveInterval);
        }

    }, 20);
}

resetBtn.addEventListener("click", () => {
    ball.style.left = "50px";
    ball.style.top = "180px";
});

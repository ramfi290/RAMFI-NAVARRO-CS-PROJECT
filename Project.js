// Basic Configuration
const BALL_RADIUS = 10;
const PADDLE_WIDTH = 80;
const PADDLE_HEIGHT = 15;
const NUM_ROWS = 4;
const NUM_COLS = 6;
const BRICK_WIDTH = (getWidth() - (NUM_COLS + 1) * 2) / NUM_COLS;
const BRICK_HEIGHT = 20;

// Global Variables
let ball, paddle, scoreText;
let dx = 4;
let dy = -4;
let score = 0;

function main() {
    // 1. Create graphical elements
    paddle = new Rectangle(PADDLE_WIDTH, PADDLE_HEIGHT);
    paddle.setPosition(getWidth()/2 - PADDLE_WIDTH/2, getHeight() - 25);
    paddle.setColor(Color.cyan);
    add(paddle);

    ball = new Circle(BALL_RADIUS);
    ball.setPosition(getWidth()/2, getHeight()/2);
    ball.setColor(Color.white);
    add(ball);

    scoreText = new Text("Score: 0", "12pt Arial");
    scoreText.setPosition(10, 20);
    add(scoreText);

    // Draw grid of bricks
    for (let i = 0; i < NUM_ROWS; i++) {
        for (let j = 0; j < NUM_COLS; j++) {
            let brick = new Rectangle(BRICK_WIDTH, BRICK_HEIGHT);
            brick.setPosition(2 + j * (BRICK_WIDTH + 2), 40 + i * (BRICK_HEIGHT + 2));
            brick.setColor(i == 0 ? Color.red : i == 1 ? Color.orange : Color.green);
            add(brick);
        }
    }

    // 2. Control listeners and game loop start
    mouseMoveMethod(movePaddle);
    setTimer(gameLoop, 20);
}

// Moves the paddle horizontally with the mouse
function movePaddle(e) {
    paddle.setPosition(e.getX() - PADDLE_WIDTH / 2, getHeight() - 25);
}

// Core game logic loop
function gameLoop() {
    ball.move(dx, dy);

    // Wall bounce logic
    if (ball.getX() + BALL_RADIUS > getWidth() || ball.getX() - BALL_RADIUS < 0) dx = -dx;
    if (ball.getY() - BALL_RADIUS < 0) dy = -dy;

    // Lose condition
    if (ball.getY() + BALL_RADIUS > getHeight()) {
        stopTimer(gameLoop);
        let txt = new Text("GAME OVER", "30pt Arial");
        txt.setPosition(getWidth()/2 - txt.getWidth()/2, getHeight()/2);
        txt.setColor(Color.red);
        add(txt);
    }

    // Collision handling
    let hit = getElementAt(ball.getX(), ball.getY() + BALL_RADIUS);
    if (hit != null) {
        if (hit == paddle) {
            dy = -Math.abs(dy); // Always bounce upward
        } else if (hit != scoreText) {
            remove(hit); // Destroy brick
            dy = -dy;
            score += 10;
            scoreText.setText("Score: " + score);
        }
    }
}

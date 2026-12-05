/* ..:: B R E A K O U T   G A M E ::..
 * breakout.js
 * Author: Minty Allred
 * Date: 11/13/26
 * Project for COSC 1350
 */

// get the canvas element from the DOM.
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

//drawing a ball requires the x position, y position, and radius
let ballRadius = 15, xPos = canvas.width / 2, yPos = canvas.height / 2;

//xy move distance. These values are used to move the ball around.
let xMoveDist = 3, yMoveDist = 3;



//function that draws the ball on the canvas
ballRender=()=>{
  ctx.beginPath();
  //arc creates circular arc starting at 0, ending at 2pi (360 degrees)
  ctx.arc(xPos, yPos, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "purple";
  ctx.fill();
  ctx.closePath();
}

paddleRender=()=>{
  ctx.beginPath();
  ctx.fillStyle = "#3c2f5f";
  ctx.fillRect(xPaddle, 385, 100, 15);
  if (moveRight === true) {
    xPaddle += 3;
  }
  else if (moveLeft === true) {
    xPaddle -= 3;
  }
}

const brickPadding = 10;
const brickWidth = 90;
const brickHeight = 25;
const brickRows = 4;
const brickColumns = 6;
const brickOffsetTop = 40;
const brickOffsetLeft = 5;
const bricks = [];

for (let row = 0; row < brickRows; row++) {
  for (let col = 0; col < brickColumns; col++) {

    bricks[row][col] = {
      x: brickOffsetLeft + (brickWidth + brickPadding) * col,
      y: brickOffsetTop + (brickHeight + brickPadding) * row,
      width: brickWidth,
      height: brickHeight
    };
  }
}

bricksRender=()=>{
  for (let i = 0; i < bricks.length; i++) {
    ctx.beginPath();
    ctx.fillStyle = "#3c2f5f";
    ctx.fillRect(bricks[i].x, bricks[i].y, bricks[i].width, bricks[i].height);
    ctx.closePath();
  }
}

document.addEventListener('keyup', function(e) {
  if (e === 37) {
    moveLeft = false;
  }
  else if (e === 39) {
    moveRight = false;
  }
});

document.addEventListener('keydown', function(e) {
  if (e === 37) {
    moveLeft = true;
  }
  else if (e === 39) {
    moveRight = true;
  }
  if (ball.dx === 0 && ball.dy === 0 && e.which === 32) {
    ball.dx = ball.speed;
    ball.dy = ball.speed;
  }
})

/*
* draw() can be thought of as our main function.
* We execute draw every few milliseconds to give our
* canvas the appearance of being animated. Notice how in the draw function
* the first thing done is ctx.clearRect(), which clears the whole canvas
* before drawing the next frame of animation.
*
* Right now, it only calls ballRender() over and over again.
* Changing the xPos and yPos will cause the ball to be drawn somewhere else
* next time the function is called.
*/
draw=()=> {
  requestAnimationFrame(draw);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ballRender();
  xPos += xMoveDist;
  yPos += yMoveDist;
  if(xPos > canvas.width - ballRadius) xMoveDist = -xMoveDist;
  if(yPos > canvas.height - ballRadius) yMoveDist = -yMoveDist;
};

  paddle.x += paddle.dx;

  if (paddle.x < wallSize) {
    paddle.x = wallSize
  }
  else if (paddle.x + brickWidth > canvas.width - wallSize) {
    paddle.x = canvas.width - wallSize - brickWidth;
  }

  // move ball by it's velocity
  ball.x += ball.dx;
  ball.y += ball.dy;

  // prevent ball from going through walls by changing its velocity
  // left & right walls
  if (ball.x < wallSize) {
    ball.x = wallSize;
    ball.dx *= -1;
  }
  else if (ball.x + ball.width > canvas.width - wallSize) {
    ball.x = canvas.width - wallSize - ball.width;
    ball.dx *= -1;
  }
  // top wall
  if (ball.y < wallSize) {
    ball.y = wallSize;
    ball.dy *= -1;
  }

  // reset ball if it goes below the screen
  if (ball.y > canvas.height) {
    ball.x = 130;
    ball.y = 260;
    ball.dx = 0;
    ball.dy = 0;
  }


  if (collides(ball, paddle)) {
    ball.dy *= -1;
    ball.y = paddle.y - ball.height;
  }

  for (let i = 0; i < bricks.length; i++) {
    const brick = bricks[i];

    if (collides(ball, brick)) {
      // remove brick from the bricks array
      bricks.splice(i, 1);

      // ball is above or below the brick, change y velocity
      // account for the balls speed since it will be inside the brick when it
      // collides
      if (ball.y + ball.height - ball.speed <= brick.y ||
          ball.y >= brick.y + brick.height - ball.speed) {
        ball.dy *= -1;
      }
      else {
        ball.dx *= -1;
      }
      break;
    }
  }

/*
 * setInterval(func, delay)
 * this built-in global JavaScript function executes 'func' function every
 * 'delay' milliseconds, and returns an interval ID. We won't really use intervalID
 * so don't worry to much about that for now.
 *
 * Try playing around with the refreshRate value.
 */

const refreshRate = 40;
const intervalID = setInterval(draw, refreshRate);

requestAnimationFrame(draw);
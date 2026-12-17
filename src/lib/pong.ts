// Pong on a 64x32 grid, the same resolution as a CHIP-8 display.
// No DOM events in here: the component passes in input and a canvas context.

export const WIDTH = 64
export const HEIGHT = 32
const PADDLE = 6
const SERVE_SPEED = 0.42
const MAX_SPEED = 0.75

// 3x5 digits, one 3-bit number per row.
const DIGITS = [
  [7, 5, 5, 5, 7], [2, 6, 2, 2, 7], [7, 1, 7, 4, 7], [7, 1, 7, 1, 7], [5, 5, 7, 1, 1],
  [7, 4, 7, 1, 7], [7, 4, 7, 5, 7], [7, 1, 1, 1, 1], [7, 5, 7, 5, 7], [7, 5, 7, 1, 7],
]

export interface Game {
  left: number
  right: number
  ball: { x: number; y: number; vx: number; vy: number }
  score: [number, number]
}

export interface Input {
  /** True while the visitor is controlling the left paddle. */
  human: boolean
  /** -1 for up, 1 for down, 0 for no key held. */
  direction: -1 | 0 | 1
}

export const newGame = (): Game => ({
  left: 13,
  right: 13,
  ball: { x: 40, y: 10, vx: -SERVE_SPEED, vy: 0.23 },
  score: [0, 0],
})

export const clampPaddle = (y: number) => Math.max(0, Math.min(HEIGHT - PADDLE, y))

export const paddleAt = (row: number) => clampPaddle(row - PADDLE / 2)

/** Moves a computer paddle toward the ball, or back to the middle when the ball is leaving. */
function chase(paddle: number, ballY: number, incoming: boolean, speed: number) {
  const target = incoming ? ballY - PADDLE / 2 : 13
  return clampPaddle(paddle + Math.max(-speed, Math.min(speed, target - paddle)))
}

function serve(direction: -1 | 1): Game['ball'] {
  const vy = (Math.random() < 0.5 ? -1 : 1) * (0.15 + Math.random() * 0.2)
  return { x: 32, y: 6 + Math.random() * 20, vx: SERVE_SPEED * direction, vy }
}

const hits = (ballY: number, paddle: number) => ballY > paddle - 1 && ballY < paddle + PADDLE
const spin = (ballY: number, paddle: number) => (ballY - paddle - PADDLE / 2) * 0.14

/** Advances the game by one 60 Hz frame, changing it in place. */
export function step(game: Game, input: Input) {
  const { ball } = game

  if (input.direction) game.left = clampPaddle(game.left + input.direction * 0.8)
  else if (!input.human) game.left = chase(game.left, ball.y, ball.vx < 0, 0.36)
  game.right = chase(game.right, ball.y, ball.vx > 0, 0.27)

  ball.x += ball.vx
  ball.y += ball.vy

  if (ball.y < 0 || ball.y > HEIGHT - 1) {
    ball.y = Math.max(0, Math.min(HEIGHT - 1, ball.y))
    ball.vy = -ball.vy
  }
  if (ball.vx < 0 && ball.x <= 3 && ball.x > 1 && hits(ball.y, game.left)) {
    ball.x = 3
    ball.vx = Math.min(MAX_SPEED, -ball.vx * 1.04)
    ball.vy = spin(ball.y, game.left)
  }
  if (ball.vx > 0 && ball.x >= 60 && ball.x < 62 && hits(ball.y, game.right)) {
    ball.x = 60
    ball.vx = Math.max(-MAX_SPEED, -ball.vx * 1.04)
    ball.vy = spin(ball.y, game.right)
  }

  if (ball.x < -2) {
    game.score[1]++
    game.ball = serve(1)
  } else if (ball.x > WIDTH + 2) {
    game.score[0]++
    game.ball = serve(-1)
  }
  if (Math.max(...game.score) > 9) game.score = [0, 0]
}

function drawDigit(ctx: CanvasRenderingContext2D, digit: number, x: number) {
  DIGITS[digit].forEach((bits, row) => {
    for (let col = 0; col < 3; col++) {
      if ((bits >> (2 - col)) & 1) ctx.fillRect(x + col, 2 + row, 1, 1)
    }
  })
}

export function draw(ctx: CanvasRenderingContext2D, game: Game) {
  ctx.fillStyle = '#030817'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.fillStyle = '#1E5BFF'
  for (let y = 0; y < HEIGHT; y += 4) ctx.fillRect(32, y, 1, 2)
  drawDigit(ctx, game.score[0], 25)
  drawDigit(ctx, game.score[1], 37)

  ctx.fillStyle = '#4FE0FF'
  ctx.fillRect(2, Math.round(game.left), 1, PADDLE)
  ctx.fillRect(61, Math.round(game.right), 1, PADDLE)

  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(Math.round(game.ball.x), Math.round(game.ball.y), 1, 1)
}
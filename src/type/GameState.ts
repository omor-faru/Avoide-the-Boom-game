export interface GameState {
  score: number
  boomRow: number
  boomCol: number
  playerPos: number
  gameOver: boolean
  movePlayer: (pos: number) => void
  tickBoom: () => void
  resetGame: () => void
}

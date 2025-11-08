import { create } from 'zustand'
import type { GameState } from '../type/GameState'

export const useGameStore = create<GameState>((set, get) => ({
  score: 0,
  boomRow: 0,
  boomCol: Math.floor(Math.random() * 3),
  playerPos: 1,
  gameOver: false,

  movePlayer: (pos) => set({ playerPos: pos }),

  tickBoom: () => {
    const state = get()
    if (state.gameOver) return
    const newRow = state.boomRow + 1
    const newCol = Math.floor(Math.random() * 3)
    const isGameOver = newRow === 5 && newCol === state.playerPos
    set({
      boomRow: newRow > 5 ? 0 : newRow,
      boomCol: newRow > 5 ? Math.floor(Math.random() * 3) : newCol,
      score: newRow > 5 ? state.score + 1 : state.score,
      gameOver: isGameOver,
    })
  },

  resetGame: () =>
    set({
      score: 0,
      boomRow: 0,
      boomCol: Math.floor(Math.random() * 3),
      playerPos: 1,
      gameOver: false,
 }),
}))

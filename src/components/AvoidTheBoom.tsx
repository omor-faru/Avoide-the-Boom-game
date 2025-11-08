import { useEffect } from 'react'
import { useGameStore } from '../store/State'

const AvoidTheBoom = () => {
  const {
    score,
    boomRow,
    boomCol,
    playerPos,
    gameOver,
    movePlayer,
    tickBoom,
    resetGame,
  } = useGameStore()

  useEffect(() => {
    if (gameOver) return
    const interval = setInterval(tickBoom, 800)
    return () => clearInterval(interval)
  }, [gameOver, tickBoom])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') movePlayer(Math.max(0, playerPos - 1))
      if (e.key === 'ArrowRight') movePlayer(Math.min(2, playerPos + 1))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [playerPos, movePlayer])

  const rows = Array.from({ length: 6 }, (_, i) =>
    [0, 1, 2].map((j) => (i === boomRow && j === boomCol ? '💣' : ''))
  )

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4'>
      <h1 className='text-2xl md:text-3xl font-bold mb-4 text-center'>
        💥 Avoid the Boom
      </h1>
      <p className='mb-4 text-lg md:text-xl'>Score: {score}</p>

      <div className='flex flex-col gap-2 w-full max-w-xs'>
        {rows.map((row, i) => (
          <div key={i} className='flex gap-2 w-full'>
            {row.map((cell, j) => (
              <div
                key={j}
                className={`flex-1 aspect-square border rounded-md flex items-center justify-center text-2xl md:text-3xl ${
                  i === 5 && j === playerPos
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200'
                }`}
                onClick={() => i === 5 && movePlayer(j)}
              >
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>

      {gameOver && (
        <div className='mt-4 flex flex-col items-center'>
          <p className='text-red-600 font-bold text-xl'>Game Over!</p>
          <button
            className='mt-2 px-6 py-2 bg-green-500 text-white rounded-lg'
            onClick={resetGame}
          >
            Restart
          </button>
        </div>
      )}

      {!gameOver && (
        <p className='mt-2 text-gray-700 text-center'>
          Use Left/Right Arrow (Desktop) or Tap Boxes (Mobile)
        </p>
      )}
    </div>
  )
}

export default AvoidTheBoom

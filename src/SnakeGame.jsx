import { useState, useEffect, useRef } from 'react'

const SnakeGame = () => {
  const canvasRef = useRef(null)
  const [gameState, setGameState] = useState('idle') // idle, playing, gameOver
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  
  const gridSize = 20
  const cellSize = 20
  const canvasWidth = gridSize * cellSize
  const canvasHeight = gridSize * cellSize
  
  const gameRef = useRef({
    snake: [{ x: 10, y: 10 }],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    food: { x: 15, y: 15 },
    gameLoop: null
  })

  // Generate random food position
  const generateFood = () => {
    const game = gameRef.current
    let newFood
    let isOnSnake
    
    do {
      newFood = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      }
      isOnSnake = game.snake.some(segment => 
        segment.x === newFood.x && segment.y === newFood.y
      )
    } while (isOnSnake)
    
    return newFood
  }

  // Initialize game
  const initGame = () => {
    gameRef.current = {
      snake: [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
      ],
      direction: { x: 1, y: 0 },
      nextDirection: { x: 1, y: 0 },
      food: generateFood(),
      gameLoop: null
    }
    setScore(0)
  }

  // Draw game
  const draw = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    const game = gameRef.current
    
    // Clear canvas
    ctx.fillStyle = '#1e1b4b' // Dark purple background
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
    
    // Draw grid
    ctx.strokeStyle = '#312e81'
    ctx.lineWidth = 0.5
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath()
      ctx.moveTo(i * cellSize, 0)
      ctx.lineTo(i * cellSize, canvasHeight)
      ctx.stroke()
      
      ctx.beginPath()
      ctx.moveTo(0, i * cellSize)
      ctx.lineTo(canvasWidth, i * cellSize)
      ctx.stroke()
    }
    
    // Draw snake
    game.snake.forEach((segment, index) => {
      if (index === 0) {
        // Head - brighter
        ctx.fillStyle = '#8b5cf6'
      } else {
        // Body - gradient effect
        const opacity = 1 - (index / game.snake.length) * 0.5
        ctx.fillStyle = `rgba(139, 92, 246, ${opacity})`
      }
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      )
      
      // Add shine effect to head
      if (index === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
        ctx.fillRect(
          segment.x * cellSize + 2,
          segment.y * cellSize + 2,
          cellSize / 3,
          cellSize / 3
        )
      }
    })
    
    // Draw food
    const game2 = gameRef.current
    ctx.fillStyle = '#ef4444'
    ctx.beginPath()
    ctx.arc(
      game2.food.x * cellSize + cellSize / 2,
      game2.food.y * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    )
    ctx.fill()
    
    // Add glow effect to food
    ctx.shadowColor = '#ef4444'
    ctx.shadowBlur = 10
    ctx.fill()
    ctx.shadowBlur = 0
  }

  // Update game logic
  const update = () => {
    const game = gameRef.current
    
    // Update direction
    game.direction = game.nextDirection
    
    // Calculate new head position
    const head = game.snake[0]
    const newHead = {
      x: head.x + game.direction.x,
      y: head.y + game.direction.y
    }
    
    // Check wall collision
    if (
      newHead.x < 0 || newHead.x >= gridSize ||
      newHead.y < 0 || newHead.y >= gridSize
    ) {
      endGame()
      return
    }
    
    // Check self collision
    if (game.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
      endGame()
      return
    }
    
    // Move snake
    game.snake.unshift(newHead)
    
    // Check food collision
    if (newHead.x === game.food.x && newHead.y === game.food.y) {
      setScore(prev => prev + 10)
      game.food = generateFood()
    } else {
      game.snake.pop()
    }
  }

  // Game loop
  const gameLoop = () => {
    update()
    draw()
  }

  // Start game
  const startGame = () => {
    initGame()
    setGameState('playing')
    
    if (gameRef.current.gameLoop) {
      clearInterval(gameRef.current.gameLoop)
    }
    
    gameRef.current.gameLoop = setInterval(gameLoop, 100)
  }

  // End game
  const endGame = () => {
    setGameState('gameOver')
    if (gameRef.current.gameLoop) {
      clearInterval(gameRef.current.gameLoop)
      gameRef.current.gameLoop = null
    }
    
    if (score > highScore) {
      setHighScore(score)
    }
  }

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameState !== 'playing') {
        if (e.key === ' ' || e.key === 'Enter') {
          startGame()
        }
        return
      }
      
      const game = gameRef.current
      const dir = game.direction
      
      switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dir.y === 0) {
            game.nextDirection = { x: 0, y: -1 }
          }
          e.preventDefault()
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dir.y === 0) {
            game.nextDirection = { x: 0, y: 1 }
          }
          e.preventDefault()
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dir.x === 0) {
            game.nextDirection = { x: -1, y: 0 }
          }
          e.preventDefault()
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dir.x === 0) {
            game.nextDirection = { x: 1, y: 0 }
          }
          e.preventDefault()
          break
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameState])

  // Initial draw
  useEffect(() => {
    draw()
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (gameRef.current.gameLoop) {
        clearInterval(gameRef.current.gameLoop)
      }
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-8">
        <div className="text-center sm:text-left">
          <div className="text-3xl font-bold text-purple-600 mb-2">Score: {score}</div>
          <div className="text-lg text-gray-600">High Score: {highScore}</div>
        </div>
      </div>
      
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className="border-4 border-purple-600 rounded-lg shadow-2xl"
        />
        
        {gameState !== 'playing' && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-lg">
            <div className="text-center text-white p-6">
              {gameState === 'idle' ? (
                <>
                  <h3 className="text-3xl font-bold mb-4">Snake Game</h3>
                  <p className="mb-6 text-purple-200">Use arrow keys or WASD to move</p>
                  <button
                    onClick={startGame}
                    className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-lg text-lg font-semibold"
                  >
                    Start Game
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-3xl font-bold mb-4">Game Over!</h3>
                  <p className="mb-2 text-2xl text-purple-200">Score: {score}</p>
                  {score === highScore && score > 0 && (
                    <p className="mb-4 text-yellow-400 font-semibold">New High Score! 🎉</p>
                  )}
                  <button
                    onClick={startGame}
                    className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-lg text-lg font-semibold mt-4"
                  >
                    Play Again
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      
      <div className="text-center text-gray-600 max-w-md">
        <p className="text-sm">
          <span className="font-semibold">Desktop:</span> Use Arrow Keys or WASD
        </p>
        <p className="text-sm mt-1">
          Eat the red dots to grow and score points. Don't hit the walls or yourself!
        </p>
      </div>
    </div>
  )
}

export default SnakeGame


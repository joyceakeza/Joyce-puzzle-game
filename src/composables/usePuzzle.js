import { ref, computed, onUnmounted } from 'vue'

const SIZE = 4
const TOTAL = SIZE * SIZE

function createSolvedBoard() {
  return Array.from({ length: TOTAL }, (_, i) => (i === TOTAL - 1 ? 0 : i + 1))
}

function countInversions(board) {
  const tiles = board.filter((n) => n !== 0)
  let inv = 0
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i] > tiles[j]) inv++
    }
  }
  return inv
}

function isSolvable(board) {
  const inv = countInversions(board)
  const emptyRow = Math.floor(board.indexOf(0) / SIZE)
  const rowFromBottom = SIZE - emptyRow
  if (SIZE % 2 === 1) return inv % 2 === 0
  return (inv + rowFromBottom) % 2 === 1
}

function shuffleBoard() {
  let board
  do {
    board = [...createSolvedBoard()]
    for (let i = board.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[board[i], board[j]] = [board[j], board[i]]
    }
  } while (!isSolvable(board) || boardsEqual(board, createSolvedBoard()))
  return board
}

function boardsEqual(a, b) {
  return a.every((v, i) => v === b[i])
}

export function usePuzzle() {
  const board = ref(shuffleBoard())
  const moves = ref(0)
  const elapsed = ref(0)
  const isPlaying = ref(false)
  const hasWon = ref(false)
  let timerId = null

  const emptyIndex = computed(() => board.value.indexOf(0))

  const isSolved = computed(() => boardsEqual(board.value, createSolvedBoard()))

  function startTimer() {
    if (timerId) return
    isPlaying.value = true
    timerId = setInterval(() => {
      elapsed.value++
    }, 1000)
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId)
      timerId = null
    }
    isPlaying.value = false
  }

  function canMove(index) {
    const empty = emptyIndex.value
    const row = Math.floor(index / SIZE)
    const col = index % SIZE
    const emptyRow = Math.floor(empty / SIZE)
    const emptyCol = empty % SIZE
    return (
      (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1)
    )
  }

  function moveTile(index) {
    if (hasWon.value || !canMove(index)) return false
    if (!isPlaying.value) startTimer()

    const empty = emptyIndex.value
    const next = [...board.value]
    ;[next[index], next[empty]] = [next[empty], next[index]]
    board.value = next
    moves.value++

    if (isSolved.value) {
      hasWon.value = true
      stopTimer()
    }
    return true
  }

  function newGame() {
    stopTimer()
    board.value = shuffleBoard()
    moves.value = 0
    elapsed.value = 0
    hasWon.value = false
    isPlaying.value = false
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  onUnmounted(stopTimer)

  return {
    SIZE,
    board,
    moves,
    elapsed,
    hasWon,
    isPlaying,
    emptyIndex,
    canMove,
    moveTile,
    newGame,
    formatTime,
  }
}

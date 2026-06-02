<script setup>
import PuzzleTile from './PuzzleTile.vue'

const props = defineProps({
  board: { type: Array, required: true },
  size: { type: Number, default: 4 },
  canMove: { type: Function, required: true },
})

const emit = defineEmits(['move'])

function handleKey(e) {
  const empty = props.board.indexOf(0)
  const row = Math.floor(empty / props.size)
  const col = empty % props.size
  const map = {
    ArrowUp: empty + props.size,
    ArrowDown: empty - props.size,
    ArrowLeft: empty + 1,
    ArrowRight: empty - 1,
  }
  const target = map[e.key]
  if (target == null || target < 0 || target >= props.board.length) return
  const targetRow = Math.floor(target / props.size)
  const targetCol = target % props.size
  if (targetRow !== row && targetCol !== col) return
  e.preventDefault()
  emit('move', target)
}
</script>

<template>
  <div
    class="board-wrap"
    tabindex="0"
    role="grid"
    aria-label="Sliding puzzle board"
    @keydown="handleKey"
  >
    <div class="board" :style="{ '--grid-size': size }">
      <PuzzleTile
        v-for="(value, index) in board"
        :key="`${index}-${value}`"
        :value="value"
        :index="index"
        :movable="canMove(index)"
        @move="emit('move', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.board-wrap {
  outline: none;
  border-radius: 20px;
}

.board-wrap:focus-visible {
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.board {
  display: grid;
  grid-template-columns: repeat(var(--grid-size), 1fr);
  gap: 10px;
  padding: 14px;
  background: var(--bg-surface);
  border-radius: 20px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-md);
}
</style>

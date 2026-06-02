<script setup>
import { computed } from 'vue'
import PuzzleBoard from './components/PuzzleBoard.vue'
import WinModal from './components/WinModal.vue'
import { usePuzzle } from './composables/usePuzzle.js'

const {
  SIZE,
  board,
  moves,
  elapsed,
  hasWon,
  canMove,
  moveTile,
  newGame,
  formatTime,
} = usePuzzle()

const formattedTime = computed(() => formatTime(elapsed.value))
</script>

<template>
  <div class="app">
    <div class="bg-glow bg-glow--1" aria-hidden="true" />
    <div class="bg-glow bg-glow--2" aria-hidden="true" />
    <div class="bg-grid" aria-hidden="true" />

    <main class="shell">
      <header class="header">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true">◈</span>
          <div>
            <h1 class="brand-title">JOYCE</h1>
            <p class="brand-tag">Sliding Tile Puzzle</p>
          </div>
        </div>
      </header>

      <section class="hud" aria-label="Game statistics">
        <div class="hud-card">
          <span class="hud-label">Moves</span>
          <span class="hud-value">{{ moves }}</span>
        </div>
        <div class="hud-card">
          <span class="hud-label">Time</span>
          <span class="hud-value mono">{{ formattedTime }}</span>
        </div>
      </section>

      <PuzzleBoard
        :board="board"
        :size="SIZE"
        :can-move="canMove"
        @move="moveTile"
      />

      <p class="hint">
        Click a tile next to the empty space, or focus the board and use arrow keys.
      </p>

      <div class="actions">
        <button type="button" class="btn-ghost" @click="newGame">
          <span class="btn-icon" aria-hidden="true">↻</span>
          New Game
        </button>
      </div>

      <footer class="footer">
        <p>Arrange tiles <strong>1 → 15</strong> with the empty slot bottom-right.</p>
      </footer>
    </main>

    <WinModal
      v-if="hasWon"
      :moves="moves"
      :time="formattedTime"
      @play-again="newGame"
    />
  </div>
</template>

<style scoped>
.app {
  position: relative;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem;
}

.bg-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
  opacity: 0.55;
}

.bg-glow--1 {
  width: 480px;
  height: 480px;
  top: -120px;
  right: -80px;
  background: radial-gradient(circle, #ddd6fe 0%, transparent 70%);
}

.bg-glow--2 {
  width: 400px;
  height: 400px;
  bottom: -100px;
  left: -60px;
  background: radial-gradient(circle, #e0e7ff 0%, transparent 70%);
}

.bg-grid {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%);
  pointer-events: none;
}

.shell {
  position: relative;
  z-index: 1;
  width: min(100%, 420px);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.header {
  text-align: center;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-mark {
  font-size: 2rem;
  color: var(--accent);
  filter: drop-shadow(0 2px 8px rgba(124, 58, 237, 0.25));
}

.brand-title {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  background: linear-gradient(135deg, #1e1b2e 20%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-tag {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.hud {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.hud-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.85rem 1rem;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
}

.hud-label {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--text-faint);
}

.hud-value {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--accent);
}

.hud-value.mono {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 500;
}

.hint {
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.actions {
  display: flex;
  justify-content: center;
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text);
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.btn-ghost:hover {
  background: var(--accent-soft);
  border-color: rgba(124, 58, 237, 0.25);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.btn-icon {
  font-size: 1.1rem;
  opacity: 0.8;
}

.footer {
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.footer strong {
  color: var(--accent);
  font-weight: 600;
}
</style>

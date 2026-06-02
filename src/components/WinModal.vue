<script setup>
defineProps({
  moves: { type: Number, required: true },
  time: { type: String, required: true },
})

defineEmits(['play-again'])
</script>

<template>
  <Teleport to="body">
    <div class="overlay" role="dialog" aria-modal="true" aria-labelledby="win-title">
      <div class="modal">
        <div class="confetti" aria-hidden="true">
          <span v-for="n in 12" :key="n" class="particle" :style="{ '--i': n }" />
        </div>
        <div class="modal-icon">✦</div>
        <h2 id="win-title" class="modal-title">Puzzle Complete!</h2>
        <p class="modal-sub">You solved it in style.</p>
        <dl class="stats-row">
          <div class="stat">
            <dt>Moves</dt>
            <dd>{{ moves }}</dd>
          </div>
          <div class="stat">
            <dt>Time</dt>
            <dd>{{ time }}</dd>
          </div>
        </dl>
        <button type="button" class="btn-primary" @click="$emit('play-again')">
          Play Again
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px);
  animation: fadeIn 0.35s ease;
}

.modal {
  position: relative;
  width: min(100%, 380px);
  padding: 2.5rem 2rem;
  text-align: center;
  background: var(--bg-surface);
  border-radius: 24px;
  border: 1px solid var(--border);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.12),
    0 0 0 1px rgba(124, 58, 237, 0.06);
  animation: slideUp 0.45s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.modal-icon {
  font-size: 2.5rem;
  color: var(--accent);
  margin-bottom: 0.5rem;
  animation: pulse 2s ease infinite;
}

.modal-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0 0 0.35rem;
  background: linear-gradient(90deg, var(--text) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.modal-sub {
  margin: 0 0 1.5rem;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.stats-row {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin: 0 0 1.75rem;
}

.stat dt {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-faint);
  margin-bottom: 0.25rem;
}

.stat dd {
  margin: 0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--accent);
}

.btn-primary {
  width: 100%;
  padding: 0.9rem 1.5rem;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, var(--accent-light) 0%, var(--accent) 100%);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.35);
}

.confetti {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  border-radius: inherit;
}

.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: hsl(calc(var(--i) * 30) 80% 65%);
  top: 50%;
  left: 50%;
  animation: burst 1.2s ease-out forwards;
  animation-delay: calc(var(--i) * 0.05s);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.85; }
}

@keyframes burst {
  to {
    transform: translate(
      calc(cos(var(--i) * 30deg) * 120px),
      calc(sin(var(--i) * 30deg) * 120px)
    ) rotate(360deg);
    opacity: 0;
  }
}
</style>

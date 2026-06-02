<script setup>
defineProps({
  value: { type: Number, required: true },
  index: { type: Number, required: true },
  movable: { type: Boolean, default: false },
})

const emit = defineEmits(['move'])
</script>

<template>
  <button
    v-if="value !== 0"
    type="button"
    class="tile"
    :class="{ movable }"
    :style="{ '--tile-hue': (value * 37) % 360 }"
    :aria-label="`Tile ${value}`"
    @click="emit('move', index)"
  >
    <span class="tile-num">{{ value }}</span>
    <span class="tile-shine" aria-hidden="true" />
  </button>
  <div v-else class="tile empty" aria-hidden="true" />
</template>

<style scoped>
.tile {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border: none;
  border-radius: 14px;
  cursor: default;
  overflow: hidden;
  background: linear-gradient(
    145deg,
    hsl(var(--tile-hue) 75% 92%) 0%,
    hsl(var(--tile-hue) 65% 82%) 100%
  );
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition:
    transform 0.2s cubic-bezier(0.34, 1.4, 0.64, 1),
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.tile.movable {
  cursor: pointer;
}

.tile.movable:hover {
  transform: scale(1.04);
  filter: brightness(0.98);
  box-shadow:
    0 8px 20px rgba(124, 58, 237, 0.15),
    0 0 0 2px rgba(124, 58, 237, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.tile.movable:active {
  transform: scale(0.97);
}

.tile.empty {
  background: rgba(0, 0, 0, 0.03);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
  border-radius: 14px;
}

.tile-num {
  position: relative;
  z-index: 1;
  font-family: 'Outfit', sans-serif;
  font-size: clamp(1.25rem, 4vw, 1.75rem);
  font-weight: 700;
  color: hsl(var(--tile-hue) 45% 32%);
}

.tile-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.7) 0%,
    transparent 50%
  );
  pointer-events: none;
}
</style>

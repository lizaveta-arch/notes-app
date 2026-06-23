<template>
  <div class="image-modal__overlay" @click.self="onClose">
    <div class="image-modal__close" @click="onClose">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="white"/>
        <path d="M26 14L14 26M14 14L26 26" stroke="#2c3e50" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>
    <img :src="imageSrc" alt="fullscreen" class="image-modal__image" :class="{ 'image-modal__image--mobile': isMobile }" />
  </div>
</template>

<script setup>
const props = defineProps({
  imageSrc: { type: String, required: true },
  isMobile: { type: Boolean, default: false }
});
const emit = defineEmits(['close']);
function onClose() { emit('close'); }
</script>

<style scoped>
.image-modal__overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.image-modal__close {
  position: absolute;
  top: 40px;
  right: 40px;
  cursor: pointer;
  transition: transform 0.3s;
}
.image-modal__close:hover { transform: scale(1.1); }
.image-modal__image {
  max-width: 1080px;
  max-height: 1080px;
  object-fit: contain;
}
.image-modal__image--mobile {
  max-width: 350px;
  max-height: 350px;
}
@media (max-width: 768px) {
  .image-modal__close {
    top: 20px;
    right: 20px;
  }
  .image-modal__close svg { width: 32px; height: 32px; }
}
</style>
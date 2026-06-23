<template>
  <div class="delete-modal__overlay" @click.self="onCancel">
    <div class="delete-modal" :class="{ 'delete-modal--mobile': isMobile }">
      <div class="delete-modal__icon">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path d="M16 18H32M20 18V16C20 15.4477 20.4477 15 21 15H27C27.5523 15 28 15.4477 28 16V18M18 18L18.5 32C18.5 32.5523 18.9477 33 19.5 33H28.5C29.0523 33 29.5 32.5523 29.5 32L30 18" stroke="#B28FE3" stroke-width="2" stroke-linecap="round"/>
          <path d="M22 23V28M26 23V28" stroke="#B28FE3" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <h2 class="delete-modal__title">Удалить заметку</h2>
      <p class="delete-modal__text">Удаленная заметка попадет в архив без возможности восстановления</p>
      <div class="delete-modal__actions" :class="{ 'delete-modal__actions--mobile': isMobile }">
        <button class="delete-modal__btn delete-modal__btn--cancel" @click="onCancel">Отменить</button>
        <button class="delete-modal__btn delete-modal__btn--delete" @click="onConfirm">Удалить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isMobile: { type: Boolean, default: false }
});
const emit = defineEmits(['confirm', 'cancel']);

function onConfirm() { emit('confirm'); }
function onCancel() { emit('cancel'); }
</script>

<style scoped>
.delete-modal__overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.delete-modal {
  width: 770px;
  background: #ffffff;
  border-radius: 16px;
  padding: 48px 40px 40px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.delete-modal--mobile {
  width: 90%;
  max-width: 400px;
  padding: 32px 24px 24px 24px;
  border-radius: 12px;
}
.delete-modal__icon { margin-bottom: 16px; }
.delete-modal__title { font-size: 24px; font-weight: 700; color: #2c3e50; margin: 0 0 12px 0; }
.delete-modal--mobile .delete-modal__title { font-size: 20px; }
.delete-modal__text { font-size: 16px; color: #666; margin: 0 0 32px 0; text-align: center; }
.delete-modal--mobile .delete-modal__text { font-size: 14px; }
.delete-modal__actions {
  display: flex;
  gap: 20px;
  width: 100%;
  justify-content: center;
}
.delete-modal__actions--mobile {
  flex-direction: column;
  gap: 12px;
}
.delete-modal__btn {
  padding: 14px 0;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
  width: 240px;
  text-align: center;
}
.delete-modal__btn--cancel {
  background-color: #f0f0f0;
  color: #2c3e50;
}
.delete-modal__btn--cancel:hover { background-color: #e0e0e0; }
.delete-modal__btn--delete {
  background-color: #7733DD;
  color: #ffffff;
}
.delete-modal__btn--delete:hover { background-color: #5a27aa; }
.delete-modal__btn:active { transform: scale(0.98); }
.delete-modal__actions--mobile .delete-modal__btn {
  width: 100%;
  padding: 16px 0;
}
</style>
<template>
  <div class="edit-modal__overlay" @click.self="onCancel">
    <div class="edit-modal" :class="{ 'edit-modal--mobile': isMobile }">
      <div class="edit-modal__header">
        <h2 class="edit-modal__title">{{ isEdit ? 'Редактирование' : 'Новая заметка' }}</h2>
        <button class="edit-modal__close" @click="onCancel">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="#2c3e50" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <div class="edit-modal__divider"></div>

      <div class="edit-modal__body" :class="{ 'edit-modal__body--mobile': isMobile }">
        <div class="edit-modal__field" :class="{ 'edit-modal__field--mobile': isMobile }">
          <input
            v-model="form.title"
            type="text"
            class="edit-modal__input"
            placeholder="Заголовок *"
          />
          <span class="edit-modal__counter">{{ form.title.length }}/10</span>
        </div>

        <div class="edit-modal__field" :class="{ 'edit-modal__field--mobile': isMobile }">
          <textarea
            v-model="form.text"
            class="edit-modal__textarea"
            placeholder="Текст заметки"
            maxlength="1000"
          />
          <span class="edit-modal__counter">{{ form.text.length }}/1000</span>
        </div>

        <div class="edit-modal__field" :class="{ 'edit-modal__field--mobile': isMobile }">
          <button class="edit-modal__image-btn" @click="triggerFileInput">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 14L7 9L11 13L16 8L18 10M2 10V14C2 15.1046 2.89543 16 4 16H16C17.1046 16 18 15.1046 18 14V6C18 4.89543 17.1046 4 16 4H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="7" cy="7" r="2" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            {{ form.image ? 'Заменить изображение' : 'Прикрепить изображение' }}
          </button>
          <input
            ref="fileInput"
            type="file"
            accept=".jpeg,.jpg,.png"
            class="edit-modal__file-input"
            @change="onFileChange"
          />
          <p v-if="form.image" class="edit-modal__file-name">{{ form.image.name }}</p>
        </div>
      </div>

      <div class="edit-modal__actions" :class="{ 'edit-modal__actions--mobile': isMobile }">
        <button class="edit-modal__btn edit-modal__btn--cancel" @click="onCancel">Отменить</button>
        <button class="edit-modal__btn edit-modal__btn--save" @click="onSave">Сохранить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  note: { type: Object, default: null },
  isMobile: { type: Boolean, default: false }
});

const emit = defineEmits(['save', 'cancel']);

const isEdit = computed(() => !!props.note);
const fileInput = ref(null);
const form = ref({
  title: props.note?.title || '',
  text: props.note?.text || '',
  image: null
});

function triggerFileInput() { fileInput.value.click(); }
function onFileChange(event) {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 1024 * 1024) {
      alert('Файл не должен превышать 1 МБ');
      return;
    }
    form.value.image = file;
  }
}
function onSave() {
  if (!form.value.title.trim()) {
    alert('Заголовок обязателен');
    return;
  }
  emit('save', { ...form.value, id: props.note?.id || Date.now() });
}
function onCancel() { emit('cancel'); }
</script>

<style scoped>
.edit-modal__overlay {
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
.edit-modal {
  width: 600px;
  max-height: 90vh;
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.edit-modal--mobile {
  width: 100%;
  height: 100%;
  max-height: 100vh;
  border-radius: 0;
  padding: 20px;
}
.edit-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 16px 0;
}
.edit-modal__title { font-size: 24px; font-weight: 700; color: #2c3e50; margin: 0; }
.edit-modal--mobile .edit-modal__title { font-size: 20px; }
.edit-modal__close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 8px;
  transition: background-color 0.2s;
}
.edit-modal__close:hover { background-color: #f0f0f0; }
.edit-modal__divider { height: 1px; background-color: #e0e0e0; margin-bottom: 24px; }
.edit-modal__body { display: flex; flex-direction: column; gap: 24px; flex: 1; }
.edit-modal__body--mobile { gap: 16px; }
.edit-modal__field { display: flex; flex-direction: column; gap: 6px; position: relative; }
.edit-modal__field--mobile { gap: 4px; }
.edit-modal__label { font-size: 14px; font-weight: 600; color: #2c3e50; }
.edit-modal__required { color: #E74C3C; }
.edit-modal__input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}
.edit-modal__input:focus { border-color: #7733DD; }
.edit-modal__textarea {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  resize: vertical;
  min-height: 120px;
  outline: none;
  transition: border-color 0.3s;
  font-family: inherit;
}
.edit-modal__textarea:focus { border-color: #7733DD; }
.edit-modal__counter { font-size: 12px; color: #999; text-align: right; }
.edit-modal__image-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background-color: #f5f5f5;
  border: 1px dashed #ddd;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: background-color 0.3s;
}
.edit-modal__image-btn:hover { background-color: #f0f0f0; }
.edit-modal__file-input { display: none; }
.edit-modal__file-name { font-size: 13px; color: #7733DD; margin: 0; }
.edit-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}
.edit-modal__actions--mobile {
  flex-direction: column-reverse;
  gap: 10px;
  margin-top: 16px;
  padding-top: 12px;
}
.edit-modal__btn {
  padding: 12px 32px;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}
.edit-modal__btn--cancel {
  background-color: #f0f0f0;
  color: #2c3e50;
}
.edit-modal__btn--cancel:hover { background-color: #e0e0e0; }
.edit-modal__btn--save {
  background-color: #7733DD;
  color: #ffffff;
}
.edit-modal__btn--save:hover { background-color: #5a27aa; }
.edit-modal__btn:active { transform: scale(0.98); }
.edit-modal__actions--mobile .edit-modal__btn {
  padding: 14px 0;
  width: 100%;
  text-align: center;
}
.edit-modal__actions--mobile .edit-modal__btn--cancel { order: 2; }
.edit-modal__actions--mobile .edit-modal__btn--save { order: 1; }
</style>
<template>
  <div
    v-if="!isMobile && viewMode === 'grid'"
    class="note note--grid"
  >
    <div class="note__header">
      <span class="note__number">#{{ index }}</span>
      <div v-if="!isArchived" class="note__menu-wrapper">
        <button v-if="!isMenuOpen" class="note__menu-btn" @click="toggleMenu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="3" r="2" fill="currentColor"/>
            <circle cx="10" cy="10" r="2" fill="currentColor"/>
            <circle cx="10" cy="17" r="2" fill="currentColor"/>
          </svg>
        </button>
        <div v-else class="note__menu">
          <button class="note__menu-item" @click="closeMenu">Свернуть</button>
          <button class="note__menu-item" @click="onEdit">Изменить</button>
          <button class="note__menu-item" @click="onDelete">Удалить</button>
        </div>
      </div>
    </div>

    <div class="note__divider"></div>

    <div class="note__body">
      <div class="note__content">
        <h3 class="note__title">{{ note.title }}</h3>
        <SafeText :text="note.text" />
        <img
          v-if="note.image"
          :src="note.image"
          alt="note image"
          class="note__image"
          @click="onImageClick"
        />
        <span class="note__date">{{ formattedDate }}</span>
      </div>
    </div>
  </div>

  <div
    v-if="!isMobile && viewMode === 'list'"
    class="note note--list"
  >
    <img
      v-if="note.image"
      :src="note.image"
      alt="note image"
      class="note__image note__image--list"
      @click="onImageClick"
    />

    <div class="note__list-content">
      <div class="note__list-header">
        <span class="note__number">#{{ index }}</span>
        <div v-if="!isArchived" class="note__actions">
          <button class="note__action-btn" @click="onEdit" title="Изменить">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12 3L17 8L6 19H1V14L12 3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="note__action-btn" @click="onDelete" title="Удалить">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 6H17M8 10V14M12 10V14M4 6L5 17C5 17.5304 5.21071 18.0391 5.58579 18.4142C5.96086 18.7893 6.46957 19 7 19H13C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L16 6M8 6V4C8 3.73478 8.10536 3.48043 8.29289 3.29289C8.48043 3.10536 8.73478 3 9 3H11C11.2652 3 11.5196 3.10536 11.7071 3.29289C11.8946 3.48043 12 3.73478 12 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <h3 class="note__title">{{ note.title }}</h3>
      <SafeText :text="note.text" />
      <span class="note__date note__date--list">{{ formattedDate }}</span>
    </div>
  </div>

  <div
    v-if="isMobile"
    class="note note--mobile"
  >
    <div class="note__header">
      <span class="note__date-mobile">{{ formattedDate }}</span>
      <span class="note__number">#{{ index }}</span>
    </div>

    <div class="note__divider"></div>

    <div class="note__body">
      <div class="note__content">
        <h3 class="note__title">{{ note.title }}</h3>
        <SafeText :text="note.text" />
        <img
          v-if="note.image"
          :src="note.image"
          alt="note image"
          class="note__image note__image--mobile"
          @click="onImageClick"
        />
      </div>
    </div>

    <div v-if="!isArchived" class="note__actions-mobile">
      <button class="note__action-btn-mobile" @click="onDelete" title="Удалить">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M3 5H15M7 5V4C7 3.73478 7.10536 3.48043 7.29289 3.29289C7.48043 3.10536 7.73478 3 8 3H10C10.2652 3 10.5196 3.10536 10.7071 3.29289C10.8946 3.48043 11 3.73478 11 4V5M5 5L5.5 14C5.5 14.2652 5.60536 14.5196 5.79289 14.7071C5.98043 14.8946 6.23478 15 6.5 15H11.5C11.7652 15 12.0196 14.8946 12.2071 14.7071C12.3946 14.5196 12.5 14.2652 12.5 14L13 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </button>
      <button class="note__action-btn-mobile" @click="onEdit" title="Изменить">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M12 2L16 6L6 16H2V12L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import SafeText from '@/components/SafeText.vue';

const props = defineProps({
  note: { type: Object, required: true },
  index: { type: Number, required: true },
  viewMode: { type: String, default: 'grid' },
  isMobile: { type: Boolean, default: false },
  isArchived: { type: Boolean, default: false }
});

const emit = defineEmits(['edit', 'delete', 'imageClick']);
const isMenuOpen = ref(false);

const formattedDate = computed(() => {
  if (!props.note.date) return '';
  const date = new Date(props.note.date);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
});

function toggleMenu() { isMenuOpen.value = !isMenuOpen.value; }
function closeMenu() { isMenuOpen.value = false; }
function onEdit() { closeMenu(); emit('edit', props.note); }
function onDelete() { closeMenu(); emit('delete', props.note); }
function onImageClick() { emit('imageClick', props.note.image); }
</script>

<style scoped>
.note {
  background-color: #E1D9E8;
  border-radius: 12px;
  border: 1px solid #B28FE3;
  padding: 20px;
  position: relative;
  transition: box-shadow 0.3s;
  box-shadow: none;
}
.note:hover { box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08); }

.note__number { font-size: 14px; font-weight: 600; color: #2c3e50; }
.note__title { font-size: 16px; font-weight: 600; color: #2c3e50; margin: 0 0 8px 0; word-break: break-word; }

.note__image {
  width: 140px;
  height: 140px;
  object-fit: cover;
  cursor: pointer;
  transition: opacity 0.3s;
  margin-bottom: 8px;
  align-self: flex-start;
  flex-shrink: 0;
}
.note__image:hover { opacity: 0.85; }
.note__date { font-size: 12px; color: #999; display: block; margin-top: auto; }

.note__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  position: relative;
}

.note__divider {
  height: 1px;
  background-color: #B28FE3;
  margin-bottom: 16px;
}

.note__body {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.note__content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.note__menu-wrapper { position: relative; display: flex; align-items: center; justify-content: flex-end; min-width: 32px; min-height: 32px; }
.note__menu-btn { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border: none; background: transparent; cursor: pointer; color: #666; border-radius: 8px; transition: background-color 0.2s; }
.note__menu-btn:hover { background-color: rgba(0, 0, 0, 0.05); }

.note__menu {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 20;
  min-width: 120px;
}
.note__menu-item {
  padding: 10px 16px;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #2c3e50;
  cursor: pointer;
  transition: background-color 0.2s;
  text-align: left;
}
.note__menu-item:hover { background-color: #f5f5f5; }

.note--grid {
  height: 650px;
  display: flex;
  flex-direction: column;
}

.note--list {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  padding: 16px;
  gap: 16px;
  min-height: 180px;
  height: auto;
}

.note__image--list {
  width: 140px;
  height: 140px;
  margin: 0;
  flex-shrink: 0;
}

.note__list-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.note__list-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
}

.note__date--list {
  margin-top: auto;
  text-align: right;
  align-self: flex-end;
}

.note__actions {
  display: flex;
  gap: 8px;
}
.note__action-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #666;
  border-radius: 8px;
  transition: background-color 0.2s, color 0.2s;
}
.note__action-btn:hover { background-color: rgba(0, 0, 0, 0.05); color: #2c3e50; }

.note--mobile {
  height: auto;
  min-height: 200px;
  padding: 14px;
  display: flex;
  flex-direction: column;
}

.note__date-mobile {
  display: block;
  font-size: 11px;
  color: #999;
}

.note--mobile .note__header {
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 6px;
}

.note--mobile .note__number { order: 1; }
.note--mobile .note__date-mobile { order: 0; }

.note--mobile .note__divider { margin-bottom: 10px; }

.note--mobile .note__body {
  flex-direction: column;
  gap: 8px;
}

.note--mobile .note__content { order: 2; }

.note__image--mobile {
  width: 180px;
  height: 180px;
  order: 1;
  margin-bottom: 8px;
  align-self: flex-start;
}

.note__actions-mobile {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
  margin-top: 8px;
}
.note__action-btn-mobile {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #666;
  border-radius: 8px;
  transition: background-color 0.2s, color 0.2s;
}
.note__action-btn-mobile:hover { background-color: rgba(0, 0, 0, 0.05); color: #2c3e50; }

@media (min-width: 769px) {
  .note__date-mobile { display: none; }
  .note__actions-mobile { display: none; }
}

@media (max-width: 768px) {
  .note--grid { display: none; }
  .note--list { display: none; }
}
</style>
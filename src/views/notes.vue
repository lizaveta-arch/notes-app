<template>
  <div class="notes">
    <header class="notes__header" :class="{ 'notes__header--mobile': isMobile }">
      <template v-if="!isMobile">
        <h1 class="notes__title">Notes</h1>
        <div class="notes__search-wrap">
          <input type="text" class="notes__search" placeholder="Поиск заметок..." v-model="searchQuery" @input="onSearchInput" />
          <button class="notes__archive-btn" @click="showArchived = !showArchived">
            {{ showArchived ? 'Заметки' : 'Архив' }}
          </button>
        </div>
      </template>
      <template v-else>
        <div class="notes__search-wrap--mobile">
          <input type="text" class="notes__search--mobile" placeholder="Поиск заметок..." v-model="searchQuery" @input="onSearchInput" />
        </div>
        <div class="notes__header--mobile-row">
          <h1 class="notes__title--mobile">Notes</h1>
          <button class="notes__archive-btn--mobile" @click="showArchived = !showArchived">
            {{ showArchived ? 'Заметки' : 'Архив' }}
          </button>
        </div>
      </template>
    </header>

    <main class="notes__main" :class="{ 'notes__main--mobile': isMobile }">
      <div v-if="!isMobile" class="notes__controls">
        <button class="notes__view-btn" :class="{ 'notes__view-btn--active': viewMode === 'grid' }" @click="viewMode = 'grid'">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="0" y="0" width="8" height="8" rx="2" fill="currentColor"/>
            <rect x="12" y="0" width="8" height="8" rx="2" fill="currentColor"/>
            <rect x="0" y="12" width="8" height="8" rx="2" fill="currentColor"/>
            <rect x="12" y="12" width="8" height="8" rx="2" fill="currentColor"/>
          </svg>
        </button>
        <button class="notes__view-btn" :class="{ 'notes__view-btn--active': viewMode === 'list' }" @click="viewMode = 'list'">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="0" y="0" width="20" height="4" rx="2" fill="currentColor"/>
            <rect x="0" y="8" width="20" height="4" rx="2" fill="currentColor"/>
            <rect x="0" y="16" width="20" height="4" rx="2" fill="currentColor"/>
          </svg>
        </button>
      </div>

      <div class="notes__list" :class="[!isMobile && (viewMode === 'grid' ? 'notes__list--grid' : 'notes__list--list'), isMobile && 'notes__list--mobile']">
        <template v-if="!showArchived">
          <Note
            v-for="(item, idx) in filteredNotes"
            :key="item.id"
            :note="item"
            :index="idx + 1"
            :view-mode="isMobile ? 'grid' : viewMode"
            :is-mobile="isMobile"
            :is-archived="false"
            @edit="openEditModal(item)"
            @delete="openDeleteModal(item)"
            @imageClick="openImageModal(item.image)"
          />
        </template>
        <template v-else>
          <p v-if="archivedNotes.length === 0" class="notes__empty">Архив пуст</p>
          <Note
            v-for="(item, idx) in archivedNotes"
            :key="item.id"
            :note="item"
            :index="idx + 1"
            :view-mode="isMobile ? 'grid' : viewMode"
            :is-mobile="isMobile"
            :is-archived="true"
            @imageClick="openImageModal(item.image)"
          />
        </template>
      </div>

      <button class="notes__add-btn" :class="{ 'notes__add-btn--mobile': isMobile }" @click="openEditModal(null)">
        <svg width="85" height="85" viewBox="0 0 85 85" fill="none">
          <circle cx="42.5" cy="42.5" r="42.5" fill="#7733DD"/>
          <path d="M42.5 25V60M25 42.5H60" stroke="white" stroke-width="4" stroke-linecap="round"/>
        </svg>
      </button>
    </main>

    <footer class="notes__footer" :class="{ 'notes__footer--mobile': isMobile }">
      <span class="notes__count">
        {{ showArchived ? 'В архиве: ' + archivedNotes.length : 'Всего заметок: ' + notes.length }}
      </span>
      <div class="notes__user">
      <img src="@/assets/images/avatar.png" alt="avatar" class="notes__avatar" />
        <span class="notes__username">elizaveta</span>
      </div>
    </footer>

    <DeleteModal v-if="deleteModalVisible" :is-mobile="isMobile" @confirm="confirmDelete" @cancel="deleteModalVisible = false" />
    <ImageModal v-if="imageModalVisible" :image-src="imageModalSrc" :is-mobile="isMobile" @close="imageModalVisible = false" />
    <EditModal v-if="editModalVisible" :note="editingNote" :is-mobile="isMobile" @save="saveNote" @cancel="editModalVisible = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import Note from './components/note/note.vue';
import DeleteModal from './components/note/delete-modal.vue';
import ImageModal from './components/note/image-modal.vue';
import EditModal from './components/note/edit-modal.vue';
import { useDebounceFn } from '@/composables/useDebounceFn';

const viewMode = ref('grid');
const searchQuery = ref('');
const deleteModalVisible = ref(false);
const imageModalVisible = ref(false);
const imageModalSrc = ref('');
const editModalVisible = ref(false);
const editingNote = ref(null);
const noteToDelete = ref(null);
const showArchived = ref(false);
const isMobile = ref(window.innerWidth <= 768);

import note from '@/assets/images/note.jpg';

const notes = ref([
  {
    id: 1,
    title: 'Обязательный заголовок',
    text: 'Composition API — это новый способ организации и написания компонентов в Vue.js, который был представлен в версии 3.0. Он предоставляет более гибкий и мощный подход к созданию компонентов по сравнению с Options API, который использовался в предыдущих версиях.  Переиспользование логики: С помощью Composition API можно легко извлекать и переиспользовать логику между компонентами, создавая так называемые "composition functions". Это значительно упрощает поддержку и тестирование кода. Composition API делает.',
    image: null,
    date: '2025-08-14T15:50:36+03:00'
  },
  {
    id: 2,
    title: 'Обязательный заголовок',
    text: 'Composition API — это новый способ организации и написания компонентов в Vue.js, который был представлен в версии 3.0. Он предоставляет более гибкий и мощный подход к созданию компонентов по сравнению с Options API, который использовался в предыдущих версиях.  Переиспользование логики: С помощью Composition API можно легко извлекать и переиспользовать логику между компонентами, создавая так называемые "composition functions". Это значительно упрощает поддержку и тестирование кода. Composition API делает.',
    image: note,
    date: '2025-08-14T15:50:36+03:00'
  },
]);

const archivedNotes = ref([]);

const filteredNotes = computed(() => {
  if (!searchQuery.value.trim()) return notes.value;
  return notes.value.filter(note =>
    note.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const debouncedSearch = useDebounceFn((query) => {
  searchQuery.value = query;
}, 250);

function onSearchInput(event) {
  debouncedSearch(event.target.value);
}

function handleResize() {
  isMobile.value = window.innerWidth <= 768;
}

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

function openDeleteModal(note) {
  noteToDelete.value = note;
  deleteModalVisible.value = true;
}

function confirmDelete() {
  const note = noteToDelete.value;
  archivedNotes.value.push(note);
  notes.value = notes.value.filter(n => n.id !== note.id);
  deleteModalVisible.value = false;
  noteToDelete.value = null;
}

function openImageModal(image) {
  if (image) {
    imageModalSrc.value = image;
    imageModalVisible.value = true;
  }
}

function openEditModal(note) {
  editingNote.value = note;
  editModalVisible.value = true;
}

function saveNote(noteData) {
  const cleanText = noteData.text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  if (editingNote.value) {
    const index = notes.value.findIndex(n => n.id === noteData.id);
    if (index !== -1) {
      notes.value[index] = {
        ...notes.value[index],
        title: noteData.title,
        text: cleanText,
        image: noteData.image ? URL.createObjectURL(noteData.image) : notes.value[index].image
      };
    }
  } else {
    notes.value.push({
      id: Date.now(),
      title: noteData.title,
      text: cleanText,
      image: noteData.image ? URL.createObjectURL(noteData.image) : null,
      date: new Date().toISOString()
    });
  }
  editModalVisible.value = false;
  editingNote.value = null;
}
</script>

<style lang="scss" src="./notes.scss" scoped />
<template>
  <div class="safe-text" v-html="sanitizedText"></div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  text: {
    type: String,
    default: ''
  }
});

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatText(text) {
  if (!text) return '';

  let formatted = escapeHtml(text);

  formatted = formatted.replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;');

  formatted = formatted.replace(/\n/g, '<br>');

  formatted = formatted.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer" class="safe-text__link">$1</a>'
  );

  return formatted;
}

const sanitizedText = computed(() => formatText(props.text));
</script>

<style scoped>
.safe-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  word-break: break-word;
  white-space: pre-wrap;
}

.safe-text__link {
  color: #7733DD;
  text-decoration: underline;
  cursor: pointer;
}

.safe-text__link:hover {
  color: #5a27aa;
}
</style>
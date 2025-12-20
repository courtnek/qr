<template>
  <div class="form-group">
    <label for="urlInput">Website URL:</label>
    <input
      id="urlInput"
      type="url"
      v-model="localValue"
      @input="updateValue"
      placeholder="https://example.com"
    />
    <small>
      Enter a website URL. The protocol (https://) will be added automatically if missing.
    </small>
    <div v-if="formattedUrl && formattedUrl !== localValue" class="formatted-preview">
      <strong>Will be encoded as:</strong> {{ formattedUrl }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { QRDataFormatter } from '../../utils/qrCodeGenerator'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const localValue = ref(props.modelValue)

// Computed property to show the formatted URL
const formattedUrl = computed(() => {
  if (!localValue.value.trim()) return ''
  return QRDataFormatter.formatURL(localValue.value)
})

watch(() => props.modelValue, (newValue) => {
  localValue.value = newValue
})

const updateValue = () => {
  // Always emit the formatted URL for QR code generation
  const formatted = localValue.value.trim() ? QRDataFormatter.formatURL(localValue.value) : ''
  emit('update:modelValue', formatted)
}
</script>

<style scoped>
.formatted-preview {
  margin-top: 0.5rem;
  padding: 0.5rem;
  background-color: #f0f0f0;
  border-radius: 4px;
  font-size: 0.875rem;
}

@media (prefers-color-scheme: dark) {
  .formatted-preview {
    background-color: #2a2a2a;
  }
}
</style>

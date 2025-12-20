<template>
  <div class="form-group">
    <label for="phoneInput">Phone Number:</label>
    <input
      id="phoneInput"
      type="tel"
      v-model="localValue"
      @input="updateValue"
      placeholder="+1 (555) 123-4567"
    />
    <small>
      Enter a phone number with country code. Formatting will be cleaned automatically.
      Include + for international numbers.
    </small>
    <div v-if="formattedPhone && formattedPhone !== localValue" class="formatted-preview">
      <strong>Will be encoded as:</strong> {{ formattedPhone }}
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

// Computed property to show the formatted phone number
const formattedPhone = computed(() => {
  if (!localValue.value.trim()) return ''
  return QRDataFormatter.formatPhone(localValue.value)
})

watch(() => props.modelValue, (newValue) => {
  localValue.value = newValue
})

const updateValue = () => {
  // Always emit the formatted phone number for QR code generation
  const formatted = localValue.value.trim() ? QRDataFormatter.formatPhone(localValue.value) : ''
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

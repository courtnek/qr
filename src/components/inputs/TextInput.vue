<template>
  <div class="form-group">
    <label for="textInput">Text Content:</label>
    <textarea
      id="textInput"
      v-model="localValue"
      @input="updateValue"
      placeholder="Enter any text you want to encode in the QR code..."
      rows="4"
    />
    <small>Enter any text, numbers, or symbols. QR codes can store up to ~4,000 characters.</small>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

// Props and emits for v-model support
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

// Local reactive value
const localValue = ref(props.modelValue)

// Watch for external changes to modelValue
watch(() => props.modelValue, (newValue) => {
  localValue.value = newValue
})

// Update parent component when local value changes
const updateValue = () => {
  emit('update:modelValue', localValue.value)
}
</script>

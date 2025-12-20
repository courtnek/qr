<template>
  <div>
    <div class="form-group">
      <label for="emailInput">Email Address:</label>
      <input
        id="emailInput"
        type="email"
        v-model="emailAddress"
        @input="updateValue"
        placeholder="user@example.com"
      />
    </div>

    <div class="form-group">
      <label for="emailSubject">Subject (optional):</label>
      <input
        id="emailSubject"
        type="text"
        v-model="emailSubject"
        @input="updateValue"
        placeholder="Email subject"
      />
    </div>

    <div class="form-group">
      <label for="emailBody">Message (optional):</label>
      <textarea
        id="emailBody"
        v-model="emailBody"
        @input="updateValue"
        placeholder="Email message body..."
        rows="3"
      />
    </div>

    <small>
      Creates a mailto: link that will open the user's email client with pre-filled information.
    </small>

    <div v-if="formattedEmail" class="formatted-preview">
      <strong>Will be encoded as:</strong> {{ formattedEmail }}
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

// Individual email components
const emailAddress = ref('')
const emailSubject = ref('')
const emailBody = ref('')

// Computed property to generate the formatted mailto URL
const formattedEmail = computed(() => {
  if (!emailAddress.value.trim()) return ''
  return QRDataFormatter.formatEmail(
    emailAddress.value,
    emailSubject.value || undefined,
    emailBody.value || undefined
  )
})

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  // Parse mailto URL back to components if needed
  if (newValue.startsWith('mailto:')) {
    const url = new URL(newValue)
    emailAddress.value = url.pathname
    emailSubject.value = url.searchParams.get('subject') || ''
    emailBody.value = url.searchParams.get('body') || ''
  } else {
    emailAddress.value = newValue
    emailSubject.value = ''
    emailBody.value = ''
  }
})

const updateValue = () => {
  emit('update:modelValue', formattedEmail.value)
}
</script>

<style scoped>
.formatted-preview {
  margin-top: 0.5rem;
  padding: 0.5rem;
  background-color: #f0f0f0;
  border-radius: 4px;
  font-size: 0.875rem;
  word-break: break-all;
}

@media (prefers-color-scheme: dark) {
  .formatted-preview {
    background-color: #2a2a2a;
  }
}
</style>

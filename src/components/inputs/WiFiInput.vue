<template>
  <div>
    <div class="form-group">
      <label for="wifiSSID">Network Name (SSID):</label>
      <input
        id="wifiSSID"
        type="text"
        v-model="ssid"
        @input="updateValue"
        placeholder="MyWiFiNetwork"
        required
      />
    </div>

    <div class="form-group">
      <label for="wifiPassword">Password:</label>
      <input
        id="wifiPassword"
        type="password"
        v-model="password"
        @input="updateValue"
        placeholder="Enter WiFi password"
      />
    </div>

    <div class="form-group">
      <label for="wifiSecurity">Security Type:</label>
      <select id="wifiSecurity" v-model="security" @change="updateValue">
        <option value="WPA">WPA/WPA2 (most common)</option>
        <option value="WEP">WEP (older, less secure)</option>
        <option value="nopass">No Password (open network)</option>
      </select>
    </div>

    <div class="form-group">
      <label>
        <input
          type="checkbox"
          v-model="hidden"
          @change="updateValue"
        />
        Hidden Network (SSID not broadcast)
      </label>
    </div>

    <small>
      Creates a WiFi QR code that devices can scan to automatically connect to your network.
      Most modern smartphones support this feature.
    </small>

    <div v-if="formattedWiFi" class="formatted-preview">
      <strong>Will be encoded as:</strong> {{ formattedWiFi }}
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

// WiFi configuration components
const ssid = ref('')
const password = ref('')
const security = ref<'WPA' | 'WEP' | 'nopass'>('WPA')
const hidden = ref(false)

// Computed property to generate the formatted WiFi string
const formattedWiFi = computed(() => {
  if (!ssid.value.trim()) return ''
  return QRDataFormatter.formatWiFi(
    ssid.value,
    password.value,
    security.value,
    hidden.value
  )
})

// Watch for external changes
watch(() => props.modelValue, (newValue) => {
  // Parse WiFi string back to components if needed
  if (newValue.startsWith('WIFI:')) {
    // Simple parsing - in a real app you might want more robust parsing
    const parts = newValue.split(';')
    for (const part of parts) {
      if (part.startsWith('S:')) ssid.value = part.substring(2)
      else if (part.startsWith('P:')) password.value = part.substring(2)
      else if (part.startsWith('T:')) security.value = part.substring(2) as any
      else if (part.startsWith('H:')) hidden.value = part.substring(2) === 'true'
    }
  } else {
    // Reset if not a WiFi string
    ssid.value = ''
    password.value = ''
    security.value = 'WPA'
    hidden.value = false
  }
})

const updateValue = () => {
  emit('update:modelValue', formattedWiFi.value)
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

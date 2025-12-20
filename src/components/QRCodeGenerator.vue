<template>
  <div class="qr-generator-form">
    <!-- Data Type Selection -->
    <div class="form-group">
      <label for="dataType">Data Type:</label>
      <select 
        id="dataType" 
        v-model="selectedDataType" 
        @change="handleDataTypeChange"
      >
        <option value="text">Plain Text</option>
        <option value="url">URL/Website</option>
        <option value="email">Email Address</option>
        <option value="phone">Phone Number</option>
        <option value="wifi">WiFi Network</option>
      </select>
    </div>

    <!-- Dynamic Input Fields Based on Data Type -->
    <component 
      :is="currentInputComponent" 
      v-model="qrData"
      @update:modelValue="generateQRCode"
    />

    <!-- QR Code Options -->
    <div class="form-group">
      <label for="errorCorrection">Error Correction Level:</label>
      <select 
        id="errorCorrection" 
        v-model="options.errorCorrectionLevel"
        @change="generateQRCode"
      >
        <option value="L">Low (~7%)</option>
        <option value="M">Medium (~15%)</option>
        <option value="Q">Quartile (~25%)</option>
        <option value="H">High (~30%)</option>
      </select>
      <small>Higher levels can recover from more damage but create larger QR codes</small>
    </div>

    <div class="form-group">
      <label for="size">QR Code Size:</label>
      <input 
        id="size"
        type="range" 
        min="200" 
        max="800" 
        step="50"
        v-model.number="options.width"
        @input="generateQRCode"
      />
      <span>{{ options.width }}px</span>
    </div>

    <!-- QR Code Output -->
    <div v-if="qrCodeDataUrl" class="qr-output">
      <h3>Generated QR Code</h3>
      <div class="qr-code-container">
        <img :src="qrCodeDataUrl" :alt="`QR Code for: ${qrData}`" />
      </div>
      <button @click="downloadQRCode">Download QR Code</button>
    </div>

    <!-- Error Display -->
    <div v-if="error" class="error">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { generateQRCodeDataUrl, type QRCodeOptions, type DataType } from '../utils/qrCodeGenerator'
import TextInput from './inputs/TextInput.vue'
import URLInput from './inputs/URLInput.vue'
import EmailInput from './inputs/EmailInput.vue'
import PhoneInput from './inputs/PhoneInput.vue'
import WiFiInput from './inputs/WiFiInput.vue'

// Reactive state for the QR code generator
const selectedDataType = ref<DataType>('text')
const qrData = ref('')
const qrCodeDataUrl = ref('')
const error = ref('')

// QR Code generation options
const options = ref<QRCodeOptions>({
  errorCorrectionLevel: 'M',
  width: 300,
  margin: 4
})

// Map data types to their corresponding input components
const inputComponents = {
  text: TextInput,
  url: URLInput,
  email: EmailInput,
  phone: PhoneInput,
  wifi: WiFiInput
}

// Computed property to get the current input component
const currentInputComponent = computed(() => {
  return inputComponents[selectedDataType.value]
})

/**
 * Handles data type selection change
 * Resets the QR data when switching between different data types
 */
const handleDataTypeChange = () => {
  qrData.value = ''
  qrCodeDataUrl.value = ''
  error.value = ''
}

/**
 * Generates a QR code from the current data and options
 * This function is called whenever the user changes input or options
 */
const generateQRCode = async () => {
  if (!qrData.value.trim()) {
    qrCodeDataUrl.value = ''
    error.value = ''
    return
  }

  try {
    error.value = ''
    qrCodeDataUrl.value = await generateQRCodeDataUrl(qrData.value, options.value)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to generate QR code'
    qrCodeDataUrl.value = ''
  }
}

/**
 * Downloads the generated QR code as a PNG file
 */
const downloadQRCode = () => {
  if (!qrCodeDataUrl.value) return

  const link = document.createElement('a')
  link.download = `qr-code-${selectedDataType.value}-${Date.now()}.png`
  link.href = qrCodeDataUrl.value
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Generate initial QR code on component mount
onMounted(() => {
  qrData.value = 'Hello, World!'
  generateQRCode()
})
</script>

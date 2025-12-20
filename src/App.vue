<template>
  <div class="qr-generator">
    <h1>QR Code Generator</h1>
    <p>Generate custom QR codes for text, URLs, and other data types</p>
    
    <QRCodeGenerator />
  </div>
</template>

<script setup lang="ts">
import QRCodeGenerator from './components/QRCodeGenerator.vue'
</script>

# QR Code Generator

A modern Vue 3 + TypeScript web application for generating custom QR codes with support for various data types including text, URLs, email addresses, phone numbers, and WiFi network information.

## Features

- **Multiple Data Types**: Support for text, URLs, emails, phone numbers, and WiFi networks
- **Customizable Options**: Adjustable error correction levels and QR code sizes
- **Real-time Generation**: QR codes update instantly as you type
- **Download Support**: Save generated QR codes as PNG images
- **Responsive Design**: Works on desktop and mobile devices
- **Well Documented**: Beginner-friendly code with extensive comments

## Understanding QR Codes

QR (Quick Response) codes are two-dimensional barcodes that can store various types of information. Here's what you need to know:

### Error Correction Levels

QR codes include error correction that allows them to be read even if partially damaged:

- **Low (L)**: ~7% of data can be restored - smallest code size
- **Medium (M)**: ~15% of data can be restored - good balance (default)
- **Quartile (Q)**: ~25% of data can be restored - more resilient
- **High (H)**: ~30% of data can be restored - largest code size

### Data Capacity

QR codes can store different amounts of data depending on the type:

- **Numeric**: Up to 7,089 characters
- **Alphanumeric**: Up to 4,296 characters  
- **Binary/Byte**: Up to 2,953 characters
- **Kanji**: Up to 1,817 characters

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd qr-code-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── QRCodeGenerator.vue     # Main QR code generator component
│   └── inputs/                 # Input components for different data types
│       ├── TextInput.vue       # Plain text input
│       ├── URLInput.vue        # URL input with auto-formatting
│       ├── EmailInput.vue      # Email with subject/body fields
│       ├── PhoneInput.vue      # Phone number input
│       └── WiFiInput.vue       # WiFi network configuration
├── utils/
│   └── qrCodeGenerator.ts      # QR code generation utilities
├── App.vue                     # Root component
├── main.ts                     # Application entry point
└── style.css                   # Global styles
```

## How It Works

### QR Code Generation

The application uses the `qrcode` npm package to generate QR codes. The process involves:

1. **Data Input**: User enters data through type-specific input components
2. **Data Formatting**: Data is formatted according to standards (e.g., mailto: for emails)
3. **QR Generation**: The formatted data is encoded into a QR code
4. **Display**: The QR code is rendered as a PNG image using HTML5 Canvas

### Data Type Formatting

Different data types are formatted to follow established standards:

- **URLs**: Automatically add `https://` if no protocol is specified
- **Emails**: Create `mailto:` links with optional subject and body
- **Phone Numbers**: Create `tel:` links with cleaned formatting
- **WiFi**: Use the standard WiFi QR format: `WIFI:T:WPA;S:NetworkName;P:Password;H:false;;`

### Component Architecture

The application uses Vue 3's Composition API with TypeScript for type safety:

- **Reactive State**: Uses `ref()` and `reactive()` for component state
- **Computed Properties**: Automatically update formatted data previews
- **Component Communication**: Uses v-model for two-way data binding
- **Type Safety**: Full TypeScript support with proper type definitions

## Customization

### Adding New Data Types

1. Create a new input component in `src/components/inputs/`
2. Add the data type to the `DataType` union in `qrCodeGenerator.ts`
3. Add formatting logic to `QRDataFormatter` class
4. Register the component in `QRCodeGenerator.vue`

### Styling

The application uses CSS custom properties for theming and supports both light and dark modes automatically based on user preferences.

## Dependencies

- **Vue 3**: Progressive JavaScript framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and development server
- **qrcode**: QR code generation library

## Browser Support

- Modern browsers with ES2020 support
- Mobile browsers (iOS Safari, Chrome Mobile)
- Desktop browsers (Chrome, Firefox, Safari, Edge)

## License

MIT License - see LICENSE file for details

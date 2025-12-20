import QRCode from 'qrcode'

/**
 * Supported data types for QR code generation
 * Each type may have specific formatting requirements
 */
export type DataType = 'text' | 'url' | 'email' | 'phone' | 'wifi'

/**
 * Error correction levels for QR codes
 * Higher levels can recover from more damage but create larger codes
 * 
 * L: Low - ~7% of data can be restored
 * M: Medium - ~15% of data can be restored  
 * Q: Quartile - ~25% of data can be restored
 * H: High - ~30% of data can be restored
 */
export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H'

/**
 * Configuration options for QR code generation
 */
export interface QRCodeOptions {
  /** Error correction level - higher levels create larger but more resilient codes */
  errorCorrectionLevel: ErrorCorrectionLevel
  /** Width/height of the generated QR code image in pixels */
  width: number
  /** Margin around the QR code in modules (the small squares that make up the code) */
  margin: number
}

/**
 * Default options for QR code generation
 * These provide a good balance of size and error correction for most use cases
 */
const defaultOptions: QRCodeOptions = {
  errorCorrectionLevel: 'M', // Medium error correction (15% recovery)
  width: 300,                // 300x300 pixel image
  margin: 4                  // 4 modules of white space around the code
}

/**
 * Generates a QR code as a data URL (base64 encoded PNG image)
 * 
 * @param data - The text/data to encode in the QR code
 * @param options - Configuration options for the QR code
 * @returns Promise that resolves to a data URL string
 * 
 * @example
 * ```typescript
 * const dataUrl = await generateQRCodeDataUrl('https://example.com')
 * // Use dataUrl as src for an img element
 * ```
 */
export async function generateQRCodeDataUrl(
  data: string, 
  options: Partial<QRCodeOptions> = {}
): Promise<string> {
  // Merge provided options with defaults
  const finalOptions = { ...defaultOptions, ...options }
  
  try {
    // Generate QR code as data URL using the qrcode library
    const dataUrl = await QRCode.toDataURL(data, {
      errorCorrectionLevel: finalOptions.errorCorrectionLevel,
      width: finalOptions.width,
      margin: finalOptions.margin,
      color: {
        dark: '#000000',  // Black squares
        light: '#FFFFFF'  // White background
      }
    })
    
    return dataUrl
  } catch (error) {
    throw new Error(`Failed to generate QR code: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

/**
 * Validates and formats different types of data for QR code encoding
 * Each data type has specific formatting requirements for optimal compatibility
 */
export class QRDataFormatter {
  /**
   * Formats a URL for QR code encoding
   * Ensures the URL has a proper protocol (http/https)
   * 
   * @param url - The URL to format
   * @returns Properly formatted URL
   */
  static formatURL(url: string): string {
    const trimmed = url.trim()
    
    // Add https:// if no protocol is specified
    if (!trimmed.match(/^https?:\/\//i)) {
      return `https://${trimmed}`
    }
    
    return trimmed
  }

  /**
   * Formats an email address for QR code encoding
   * Creates a mailto: link that will open the user's email client
   * 
   * @param email - The email address
   * @param subject - Optional email subject
   * @param body - Optional email body
   * @returns Formatted mailto URL
   */
  static formatEmail(email: string, subject?: string, body?: string): string {
    let mailto = `mailto:${email.trim()}`
    
    const params = new URLSearchParams()
    if (subject) params.append('subject', subject)
    if (body) params.append('body', body)
    
    const queryString = params.toString()
    if (queryString) {
      mailto += `?${queryString}`
    }
    
    return mailto
  }

  /**
   * Formats a phone number for QR code encoding
   * Creates a tel: link that will open the phone dialer
   * 
   * @param phone - The phone number
   * @returns Formatted tel URL
   */
  static formatPhone(phone: string): string {
    // Remove all non-digit characters except + for international numbers
    const cleaned = phone.replace(/[^\d+]/g, '')
    return `tel:${cleaned}`
  }

  /**
   * Formats WiFi network information for QR code encoding
   * Uses the standard WiFi QR code format that most devices can recognize
   * 
   * @param ssid - Network name
   * @param password - Network password
   * @param security - Security type (WPA, WEP, or none)
   * @param hidden - Whether the network is hidden
   * @returns Formatted WiFi string
   */
  static formatWiFi(
    ssid: string, 
    password: string, 
    security: 'WPA' | 'WEP' | 'nopass' = 'WPA',
    hidden: boolean = false
  ): string {
    // Escape special characters in SSID and password
    const escapedSSID = ssid.replace(/[\\;,":]/g, '\\$&')
    const escapedPassword = password.replace(/[\\;,":]/g, '\\$&')
    
    return `WIFI:T:${security};S:${escapedSSID};P:${escapedPassword};H:${hidden ? 'true' : 'false'};;`
  }
}

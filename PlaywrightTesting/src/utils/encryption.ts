import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';

dotenv.config();

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'DefaultSecureKey';

export class EncryptionUtil {
  /**
   * Encrypt a plain text string
   * @param plainText - Text to encrypt
   * @returns Encrypted string
   */
  static encrypt(plainText: string): string {
    try {
      const encrypted = CryptoJS.AES.encrypt(plainText, ENCRYPTION_KEY).toString();
      return encrypted;
    } catch (error) {
      console.error('Encryption failed:', error);
      throw new Error('Failed to encrypt data');
    }
  }

  /**
   * Decrypt an encrypted string
   * @param encryptedText - Encrypted text to decrypt
   * @returns Decrypted plain text
   */
  static decrypt(encryptedText: string): string {
    try {
      if (!encryptedText || encryptedText.trim() === '') {
        return '';
      }
      const decrypted = CryptoJS.AES.decrypt(encryptedText, ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8);
      if (!decrypted || decrypted.trim() === '') {
        console.warn('Decrypted value is empty, returning original');
        return encryptedText;
      }
      return decrypted;
    } catch (error) {
      console.warn('Decryption failed, returning original value:', error);
      // Return original value if decryption fails
      return encryptedText;
    }
  }

  /**
   * Decrypt credentials from environment variables
   * @param encryptedValue - Encrypted value from env
   * @returns Decrypted credential
   */
  static getDecryptedCredential(encryptedValue: string): string {
    return this.decrypt(encryptedValue);
  }
}

// Export for direct use
export default EncryptionUtil;

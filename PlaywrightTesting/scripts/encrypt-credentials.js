#!/usr/bin/env node

/**
 * Credential Encryption Helper Script
 * 
 * Usage: node scripts/encrypt-credentials.js
 * 
 * This script helps generate encrypted credentials for the .env file
 */

const CryptoJS = require('crypto-js');
const readline = require('readline');

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'PlaywrightBDDTestingFramework2024SecureKey123';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function encrypt(text) {
  try {
    const encrypted = CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString();
    return encrypted;
  } catch (error) {
    console.error('Encryption failed:', error.message);
    return null;
  }
}

function promptForCredential(name, callback) {
  rl.question(`Enter ${name}: `, (value) => {
    callback(value);
  });
}

console.log('\n🔐 Credential Encryption Tool');
console.log('================================\n');
console.log(`Using encryption key: ${ENCRYPTION_KEY.substring(0, 20)}...\n`);

const credentials = {};
const credentialNames = ['User Email', 'User Password', 'Admin Email', 'Admin Password'];
const credentialKeys = ['USER_EMAIL', 'USER_PASSWORD', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'];

let currentIndex = 0;

function processNext() {
  if (currentIndex < credentialNames.length) {
    promptForCredential(credentialNames[currentIndex], (value) => {
      if (value.trim()) {
        const encrypted = encrypt(value);
        if (encrypted) {
          credentials[credentialKeys[currentIndex]] = encrypted;
          console.log(`✓ ${credentialNames[currentIndex]} encrypted\n`);
        } else {
          console.log(`✗ Failed to encrypt ${credentialNames[currentIndex]}\n`);
        }
      }
      currentIndex++;
      processNext();
    });
  } else {
    console.log('\n✅ Encryption Complete!');
    console.log('================================\n');
    console.log('Add these to your .env file:\n');

    console.log(`# Encrypted Credentials`);
    credentials[credentialKeys[0]] && 
      console.log(`USER_EMAIL_ENCRYPTED=${credentials[credentialKeys[0]]}`);
    credentials[credentialKeys[1]] && 
      console.log(`USER_PASSWORD_ENCRYPTED=${credentials[credentialKeys[1]]}`);
    credentials[credentialKeys[2]] && 
      console.log(`ADMIN_EMAIL_ENCRYPTED=${credentials[credentialKeys[2]]}`);
    credentials[credentialKeys[3]] && 
      console.log(`ADMIN_PASSWORD_ENCRYPTED=${credentials[credentialKeys[3]]}`);

    console.log('\n');

    rl.close();
    process.exit(0);
  }
}

processNext();

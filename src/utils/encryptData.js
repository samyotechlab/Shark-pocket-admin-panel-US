import CryptoJS from 'crypto-js';

export const encryptData = (key, data) => {
  const dataString = JSON.stringify(data);
  const encrypted = CryptoJS.AES.encrypt(dataString, key).toString();
  return encrypted;
};
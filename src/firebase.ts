import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: 'AIzaSyDSLJxTuscYn93YUZ1ZH-dXM3yAFhYsLN0',
  authDomain: 'liquid-listing.firebaseapp.com',
  projectId: 'liquid-listing',
  storageBucket: 'liquid-listing.firebasestorage.app',
  messagingSenderId: '417057716754',
  appId: '1:417057716754:web:3f1d512520ca0bae91b6cb',
}

export const app = initializeApp(firebaseConfig)

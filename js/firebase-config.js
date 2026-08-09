const firebaseConfig = {
  apiKey: "AIzaSyB9brkM8VKxU5_fCDXyGzTbIKc4TxdxMDU", authDomain: "noithathieuhoa-6f3da.firebaseapp.com",
  databaseURL: "https://noithathieuhoa-6f3da-default-rtdb.firebaseio.com", projectId: "noithathieuhoa-6f3da",
  storageBucket: "noithathieuhoa-6f3da.firebasestorage.app", messagingSenderId: "895577669386", appId: "1:895577669386:web:2b87126f138028324104f3"
};
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// firebase.js
<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCU6xrsYZD9Y3TUk3jDtXJFPoziS8jpb0k",
    authDomain: "careernav-f3d85.firebaseapp.com",
    projectId: "careernav-f3d85",
    storageBucket: "careernav-f3d85.firebasestorage.app",
    messagingSenderId: "543823413253",
    appId: "1:543823413253:web:7aebee2835ffaba988dc6c",
    measurementId: "G-DF5M2DCVMJ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>

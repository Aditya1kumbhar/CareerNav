import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Login.css"; // Custom styles
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCU6xrsYZD9Y3TUk3jDtXJFPoziS8jpb0k",
  authDomain: "careernav-f3d85.firebaseapp.com",
  projectId: "careernav-f3d85",
  storageBucket: "careernav-f3d85.appspot.com",
  messagingSenderId: "543823413253",
  appId: "1:543823413253:web:7aebee2835ffaba988dc6c",
  measurementId: "G-DF5M2DCVMJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("✅ Login successful!");
      window.location.href = "/quiz.html"; // redirect after login
    } catch (error) {
      setErrorMsg("❌ Login failed: " + error.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box shadow-lg">
        <h2 className="text-gradient">CareerNav Login 🚀</h2>
        <input
          className="form-control my-2"
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form-control my-2"
          type="password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-primary w-100 mt-2" onClick={login}>
          🔐 Login
        </button>
        {errorMsg && <div className="alert alert-danger mt-3">{errorMsg}</div>}
      </div>
    </div>
  );
}

export default Login;

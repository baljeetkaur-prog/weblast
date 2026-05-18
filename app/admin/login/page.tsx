"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import "./AdminLogin.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);

const [showPassword, setShowPassword] = useState(false);
const handleLogin = async () => {
  try {
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.error || "Login failed");
      return;
    }

    if (data.success) {
      toast.success("Login successful!");

      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 500);
    }
  } catch (err) {
    toast.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="admin-login">
      <div className="login-card">
        
        {/* 🔥 Logo */}
        <div className="login-logo">
          <Image
            src="/images/final_logo.png"
            alt="Logo"
            width={140}
            height={50}
          />
        </div>

        <h2>Admin Panel</h2>
        <p>Login to manage website</p>

       <div className="input-group">
  <label>Email</label>
  <input
    type="email"
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

<div className="input-group">
  <label>Password</label>

  <div className="password-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      onChange={(e) => setPassword(e.target.value)}
    />

    <span
      className="eye-icon"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
</div>

     <button onClick={handleLogin} disabled={loading}>
  {loading ? "Logging in..." : "Login"}
</button>
      </div>
    </div>
  );
}
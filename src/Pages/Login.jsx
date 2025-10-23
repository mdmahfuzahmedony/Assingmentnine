import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router"; // 1. react-router-dom ব্যবহার করুন
import { toast } from "react-toastify";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

// 2. সরাসরি 'auth' অবজেক্টটি import করুন, 'app' নয়
import { auth } from "../Firebase/Firebase"; 

// 3. CSS পাথটি ঠিক করুন
import "../Component/Custom.css"; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();

  // Handle Email/Password Login
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      return toast.error("Please fill in both email and password.");
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Logged in successfully!");
      navigate("/"); // সফলভাবে লগইন হলে হোম পেজে পাঠান
    } catch (err) {
      toast.error("Invalid email or password!");
      console.error("Login error:", err.message);
    }
  };

  // Handle Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Signed in with Google successfully!");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Google Sign-In failed.");
      console.error("Google Sign-In failed:", err);
    }
  };

  return (
    <div className="main_container mx-auto">
      <div className="flex justify-center items-center min-h-screen">
        <div className="hero">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl font-bold">
                Please <span className="text-blue-600">Login</span>
              </h1>
              <p className="py-6">
                Welcome back! Log in to access your account and continue your journey with us.
              </p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
              <div className="card-body">
                <form onSubmit={handleLogin}>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      type="email"
                      className="input input-bordered"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Password</span>
                    </label>
                    <input
                      type="password"
                      className="input input-bordered"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  <div className="form-control mt-6">
                    <button type="submit" className="btn btn-primary w-full">
                      Login
                    </button>
                  </div>
                </form>

                <div className="divider">OR</div>

                <button
                  className="btn bg-white text-black border-[#e5e5e5] w-full"
                  onClick={handleGoogleSignIn}
                >
                  {/* Google SVG Icon */}
                  Sign In with Google
                </button>

                <p className="mt-4 text-sm text-center">
                  Don't have an account?{" "}
                  <NavLink to="/register" className="text-blue-500 hover:underline">
                    Sign up
                  </NavLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
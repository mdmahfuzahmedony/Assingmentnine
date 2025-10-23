import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../Firebase/Firebase";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password.length < 6)
      return toast.error("Password must be at least 6 characters long.");
    if (!/[A-Z]/.test(password))
      return toast.error("Must contain an uppercase letter.");
    if (!/[a-z]/.test(password))
      return toast.error("Must contain a lowercase letter.");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: name, photoURL });
      toast.success("Account created successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Registration failed.");
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Signed in with Google successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Google Sign-In failed.");
    }
  };

  return (
    <div className="main_container mx-auto">
      <div className="flex justify-center items-center min-h-screen">
        <div className="hero">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl font-bold">
                Please <span className="text-red-600">Register</span>
              </h1>
              <p className="py-6">
                Join our community to discover amazing toys and bring joy to
                your family's playtime.
              </p>
            </div>

            <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
              <div className="card-body">
                <form onSubmit={handleRegister}>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Name</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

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
                      <span className="label-text">Photo URL</span>
                    </label>
                    <input
                      type="url"
                      className="input input-bordered"
                      value={photoURL}
                      onChange={(e) => setPhotoURL(e.target.value)}
                      placeholder="https://example.com/photo.jpg"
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
                    <button type="submit" className="btn btn-neutral w-full">
                      Sign Up
                    </button>
                  </div>
                </form>

                <div className="divider">OR</div>

                <button
                  className="btn bg-white text-black border-[#e5e5e5] w-full"
                  onClick={handleGoogleSignIn}
                >
                  Sign Up with Google
                </button>

                <p className="mt-4 text-sm text-center">
                  Already have an account?{" "}
                  <NavLink
                    to="/login"
                    className="text-blue-500 hover:underline"
                  >
                    Sign in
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

export default Register;

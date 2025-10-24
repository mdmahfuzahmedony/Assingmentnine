import React, { useContext } from "react";
import { NavLink } from "react-router"; // 🟢 ঠিক করা হয়েছে (আগে ভুল ছিল)
import { AuthContext } from "../AuthContext/AuthContext"; // 🔹 তোমার Context import করো

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext); // context theke user & logOut নিলাম

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("User logged out successfully");
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="max-w-[1400px] mx-auto border">
      <div className="navbar bg-base-100 shadow-sm">
        {/* Left Side */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul className="menu menu-horizontal px-1">
              <li className="text-[16px] font-semibold">
                <NavLink to="/home">Home</NavLink>
              </li>
              {user && (
                <li className="text-[16px] font-semibold">
                  <NavLink to="/myprofile">My Profile</NavLink>
                </li>
              )}
              {!user && (
                <>
                  <li className="text-[16px] font-semibold">
                    <NavLink to="/login">Login</NavLink>
                  </li>
                  <li className="text-[16px] font-semibold">
                    <NavLink to="/register">Register</NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>
          <NavLink to={"/home"} className=" text-xl font-bold text-white">
            ToyLand
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="navbar-end gap-3">
          {/* Middle menu (desktop view) */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li className="text-[16px] font-semibold">
                <NavLink to="/home">Home</NavLink>
              </li>

              {!user && (
                <>
                  {user && (
                    <li className="text-[16px] font-semibold">
                      <NavLink to="/myprofile">My Profile</NavLink>
                    </li>
                  )}
                  <li className="text-[16px] font-semibold">
                    <NavLink to="/login">Login</NavLink>
                  </li>
                  <li className="text-[16px] font-semibold">
                    <NavLink to="/register">Register</NavLink>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* 🔹 যদি user login থাকে */}
          {user ? (
            <>
              {/* User Photo */}
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-amber-500"
                  title={user.displayName || user.email}
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-black font-bold">
                  {user.displayName ? user.displayName[0].toUpperCase() : "U"}
                </div>
              )}

              {/* Logout Button */}
              <button
                onClick={handleLogOut}
                className="btn bg-blue-500 text-black py-2 px-4 rounded-lg hover:bg-blue-600"
              >
                Sign Out
              </button>
            </>
          ) : (
            // 🔹 যদি login না থাকে
            <NavLink
              to="/login"
              className="btn bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

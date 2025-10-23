import React from "react";
import "../Component/Custom.css";
import { NavLink } from "react-router";

// import toy from "../image/toy.jpg"

const Header = () => {
  return (
    <div className="main_container  mx-auto ">
      <div className="flex justify-between items-center py-4">
        <div>
          <p>100% Secured Payment</p>
        </div>
        <div>
          <p>7 Days Return Policy</p>
        </div>
        <div>
          <p>Free Shipping over $5</p>
        </div>
      </div>

      <div className="navbar  shadow-sm">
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
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52  shadow"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <NavLink to={"home"} className=" text-[30px] font-black ">
           Toy <span className="text-blue-700">varse</span>
          </NavLink>
        </div>


        <div className="navbar-end gap-19">
          <ul className="menu menu-horizontal px-1">
            <nav className="flex gap-6 p-4  justify-center">
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  `relative text-[14px] font-semibold transition-all duration-300 
           ${
             isActive
               ? "text-blue-700 scale-110"
               : "text-gray-200 hover:text-blue-900"
           }`
                }
              >
                Home 
                {({ isActive }) =>
                  `absolute left-0 -bottom-1 h-[2px] w-full bg-blue-600 transition-transform duration-300
             ${isActive ? "scale-x-100" : "scale-x-0"}`
                }
              </NavLink>

              <NavLink
                to="/alltoy"
                className={({ isActive }) =>
                  `relative text-[14px] font-semibold transition-all duration-300 
           ${
             isActive
               ? "text-blue-700 scale-110"
               : "text-gray-200 hover:text-blue-900"
           }`
                }
              >
                All Toy
              </NavLink>
            </nav>
          </ul>
          <div className="flex items-center gap-5">
            <p>image</p>
            <NavLink to={"/login"} className="btn bg-blue-700">Sing in </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

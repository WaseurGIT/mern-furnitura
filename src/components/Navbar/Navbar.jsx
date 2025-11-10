import React from "react";
import { CiHeart, CiMenuBurger } from "react-icons/ci";
import { IoCartOutline, IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import "./Navbar.css"

const Navbar = () => {
  const links = (
    <>
      <li>
        <button className="p-2 hover:bg-gray-100 rounded">
          <CiMenuBurger className="text-2xl text-gray-700" />
        </button>
      </li>
      <li>
        <button className="p-2 hover:bg-gray-100 rounded">
          <IoSearchOutline className="text-2xl text-gray-700" />
        </button>
      </li>
      <li>
        <button className="p-2 hover:bg-gray-100 rounded">
          <CiHeart className="text-2xl text-gray-700" />
        </button>
      </li>
      <li>
        <button className="p-2 hover:bg-gray-100 rounded">
          <IoCartOutline className="text-2xl text-gray-700" />
        </button>
      </li>
    </>
  );

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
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
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="ml-26">
            <a href="/" className="text-2xl font-bold lobster-regular">
              Funitura
            </a>
            <br />
            <span className="text-xs">Scandy Furnitures</span>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex lg:items-center lg:justify-evenly">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        {/* <div className="navbar-end">
          <a className="btn">Button</a>
        </div> */}
      </div>
    </div>
  );
};

export default Navbar;

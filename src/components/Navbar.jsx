import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { FaBagShopping } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const navItems = [
  {
    path: "/",
    label: "Furniture",
  },
  {
    path: "/shop",
    label: "Shop",
  },
  {
    path: "/about",
    label: "About Us",
  },
  {
    path: "/contact",
    label: "Contact",
  },
];

const NavItems = ({ toggleMenu }) => {
  return (
    <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8">
      {navItems.map((item, index) => {
        return (
          <li key={index} onClick={toggleMenu}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "text-primary font-bold" : "hover:text-primary"
              }
            >
              {item.label}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  function toggleMenu() {
    setIsMenuOpen((prevState) => !prevState);
  }

  // when scroll apply bg color to navbar
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.addEventListener("scroll", handleScroll);
    };
  }, []);


  // cart items from context
  const {cartCount} = useContext(CartContext)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent text-white'}`}
    >
      <nav className="section-container flex justify-between items-center">
        {/* logo */}
        <Link to="/" className="font-bold text-xl">
          Panto
        </Link>

        {/* desktop menu items */}
        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* cart icon */}
        <div className="hidden md:block cursor-pointer relative">
          <FaBagShopping className="text-xl" />
          <sup className="absolute top-0 -right-3 bg-primary text-white size-5 rounded-full flex justify-center items-center text-xs">
            {cartCount}
          </sup>
        </div>

        {/* hamburger menu for mobile*/}
        <div onClick={toggleMenu} className="md:hidden cursor-pointer text-xl">
          {isMenuOpen ? null : <FaBars />}
        </div>

        {/* mobile menu items */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-black/80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          } md:hidden`}
        >
          {/* cross icon */}
          <div
            className="absolute right-5 top-5 text-xl cursor-pointer"
            onClick={toggleMenu}
          >
            <FaTimes />
          </div>
          <NavItems toggleMenu={toggleMenu} />
        </div>
      </nav>
    </header>
  );
}

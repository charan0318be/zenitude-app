import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import image from '../assets/logo.svg'

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={image}
            alt="logo"
            className="w-10"
          />
          <h1 className="text-2xl font-semibold">
            <span className="text-gray-900 dark:text-white">Vize</span>
            <span className="text-teal-600 dark:text-teal-400">EST</span>
          </h1>
        </div>

        {/* Menu Items */}
        <ul className="hidden md:flex gap-10 text-gray-700 dark:text-gray-300 font-medium">
          <li className="hover:text-teal-600 cursor-pointer">Features</li>
          <li className="hover:text-teal-600 cursor-pointer">Solutions</li>
          <li className="hover:text-teal-600 cursor-pointer">Enterprise</li>
          <li className="hover:text-teal-600 cursor-pointer">About</li>
          <li className="hover:text-teal-600 cursor-pointer">Contact</li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 border rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <FiSun size={20} className="text-yellow-400" />
            ) : (
              <FiMoon size={20} className="text-gray-700 dark:text-gray-300" />
            )}
          </button>

          <button className="text-gray-700 dark:text-gray-300">Sign In</button>

          <button className="bg-gradient-to-r from-teal-500 to-teal-700 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:opacity-90">
            Request Demo
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;













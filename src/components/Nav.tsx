import { useState } from "react";
import "./nav.css";
import logo from "../assets/headerLogo.png";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-14 w-full flex justify-between items-center px-6 md:px-18 bg-white shadow">
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-8" />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-600">
        <li className="links cursor-pointer">Home</li>
        <li className="links cursor-pointer">About</li>
        <li className="links cursor-pointer">Services</li>
        <li className="links cursor-pointer">Contact</li>
      </ul>

      {/* Mobile Menu Button */}
   <button 
          className="md:hidden flex flex-col gap-1"
          onClick={()=>setIsOpen(!isOpen)}
          >
        <span className="w-6 h-0.5 bg-gray-600"></span>
        <span className="w-6 h-0.5 bg-gray-600"></span>
        <span className="w-6 h-0.5 bg-gray-600"></span>
        
      </button>

      {/* Mobile Dropdown */}

      {isOpen && (
        <div className="absolute top-14 left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col items-center gap-4 py-4 text-gray-600">
            <li className="links cursor-pointer">Home</li>
            <li className="links cursor-pointer">About</li>
            <li className="links cursor-pointer">Services</li>
            <li className="links cursor-pointer">Contact</li>
          </ul>
        </div>
      )}

    </nav>
  );
};

export default Nav;

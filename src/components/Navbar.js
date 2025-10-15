import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { useState } from "react";

function Navbar() {
    const [showMenu, setShowMenu] = useState(false);

    
    const handleToggle = () => {
        setShowMenu(!showMenu);
    };

    return (
        <div className="w-full bg-white fixed top-0 z-50 shadow">
            <div className="container mx-auto flex items-center justify-between px-4 py-8 sm-12 md:px-24 lg:px-34">

                {/* Left - Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500"></div>
                    <h1 className="text-xl">
                        <span className="font-bold">Harshit Agarwal</span>
                        <span> / </span>
                        <span>Frontend Developer</span>
                    </h1>
                </div>

                {/* Middle - Menu Links */}
                <div className="hidden md:flex items-center space-x-6">
                    <NavLink to="/" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}` }>About Me</NavLink>
                    <NavLink to="/Resume" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Resume</NavLink>
                    <NavLink to="/Projects" className={({ isActive }) =>  `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Projects</NavLink>
                    <NavLink to="/Contact" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Contact</NavLink>
                </div>

                {/* Right - Mobile Icon */}
               <div className="md:hidden">
                 {showMenu ? (
                    <FaXmark onClick={handleToggle} className="text-xl cursor-pointer" />
                ) : (
                    <FaBars onClick={handleToggle} className="text-xl cursor-pointer" />
                )}
               </div>
            </div>

            {/* Mobile Menu */}
            {showMenu && (
                <div className="md:hidden flex flex-col items-center space-y-6 h-screen py-20 bg-white">
                    <NavLink  onClick={handleToggle} to="/" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}` }>About Me</NavLink>
                    <NavLink onClick={handleToggle} to="/Resume" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Resume</NavLink>
                    <NavLink onClick={handleToggle} to="/Projects" className={({ isActive }) =>  `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Projects</NavLink>
                    <NavLink onClick={handleToggle} to="/Contact" className={({ isActive }) => `uppercase hover:text-blue-600 ${isActive ? "text-blue-500" : ""}`}>Contact</NavLink>
                
                </div>
            )}
        </div>
    );
}

export default Navbar;

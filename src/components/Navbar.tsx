"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // <nav className="bg-white text-black px-6 py-4 fixed top-0 left-0 w-full z-50 shadow-md  ">
    <nav className="sticky top-0 w-full bg-white text-black px-6 py-4 shadow-md z-50">


      <div className="flex justify-between items-center max-w-7xl mx-auto ">

        {/* Logo */}
        <Image
          src="/x-logo.53bd51ba.png"
          alt="Company Logo"
          width={120}
          height={40}
        />


        <div className="hidden md:flex items-center space-x-6">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a
            href={process.env.NEXT_PUBLIC_SECOND_FORM}
            target="_blank"
            rel="noopener noreferrer"
          >Ask Question</a>
          <a
            href={process.env.NEXT_PUBLIC_FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Xomidhan
          </a>
        </div>


        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>



      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50
  ${isOpen ? "translate-x-0" : "translate-x-full"}
  w-64`}
      >
        <div className="p-6 space-y-6">

          <button
            className="text-2xl mb-6"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>

          <a href="#home" className="block" onClick={() => setIsOpen(false)}>
            Home
          </a>

          <a href="#about" className="block" onClick={() => setIsOpen(false)}>
            About
          </a>

          <a
            href={process.env.NEXT_PUBLIC_SECOND_FORM}
            target="_blank"
            rel="noopener noreferrer"
            className="block" onClick={() => setIsOpen(false)}
          >Ask Question</a>


          <a
            href={process.env.NEXT_PUBLIC_FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            onClick={() => setIsOpen(false)}
          >
            Join Xomidhan
          </a>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
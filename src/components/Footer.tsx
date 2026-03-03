import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Logo Image */}
        <div className="flex justify-center mb-4">
          <Image
            src="/logo.png"   
            alt="Company Logo"
            width={120}
            height={60}
            className="object-contain"
          />
        </div>

        {/* Paragraph */}
        <p className="max-w-full mx-auto text-sm leading-relaxed mb-6 text-gray-400">
          Copyright © - Any unauthorized use or reproduction of whole or any part of it is strictly prohibited, even if the use is for educational purposes. For use for educational purposes, please email to xomidhan@gmail.com. Xomidhan reserves all rights to take appropriate action, including legal action against any infringement. All disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai. To contact Xomidhan organization, please send mail to xomidhan@gmail.com
        </p>

        <div className="flex justify-center space-x-6 mb-6">

          <Link href="#" className="hover:text-white transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 5.03 3.66 9.2 8.44 9.93v-7.03H7.9v-2.9h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.9h-2.33V22c4.78-.73 8.44-4.9 8.44-9.93z"/>
            </svg>
          </Link>

          <Link href="#" className="hover:text-white transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.6 8.6 0 01-2.72 1.04 4.28 4.28 0 00-7.3 3.9 12.15 12.15 0 01-8.82-4.47 4.27 4.27 0 001.33 5.71 4.2 4.2 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.98A8.6 8.6 0 012 19.54a12.12 12.12 0 006.56 1.92c7.87 0 12.18-6.52 12.18-12.18 0-.19 0-.38-.01-.57A8.7 8.7 0 0022.46 6z"/>
            </svg>
          </Link>

          <Link href="#" className="hover:text-white transition">
            {/* Instagram */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm5 5a5 5 0 110 10 5 5 0 010-10zm6.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z"/>
            </svg>
          </Link>

        </div>


      </div>
    </footer>
  );
};

export default Footer;
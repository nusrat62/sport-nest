import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#040d1a] text-gray-400 py-12 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
       
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Sport<span className="text-[#00a8ff]">Nest</span>
          </h2>
          <p className="text-sm leading-relaxed max-w-xs text-gray-400">
            Your trusted platform to find and book sports facilities easily. Play more, worry less.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold text-base mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white transition-colors duration-200">Home</a></li>
            <li><a href="#facilities" className="hover:text-white transition-colors duration-200">Facilities</a></li>
            <li><a href="#bookings" className="hover:text-white transition-colors duration-200">My Bookings</a></li>
            <li><a href="#login" className="hover:text-white transition-colors duration-200">Login</a></li>
          </ul>
        </div>

    
        <div>
          <h3 className="text-white font-semibold text-base mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#help" className="hover:text-white transition-colors duration-200">Help Center</a></li>
            <li><a href="#privacy" className="hover:text-white transition-colors duration-200">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors duration-200">Contact Us</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-semibold text-base">Follow Us</h3>
          <div className="flex space-x-4 text-xl text-gray-300">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
              <FaYoutube />
            </a>
          </div>
          <p className="text-sm text-gray-500">Stay connected for updates & offers.</p>
        </div>

      </div>

      <div className="border-t border-gray-800/60 max-w-7xl mx-auto mt-12"></div>
   
      <div className="mt-6 text-center text-xs text-gray-500 tracking-wide">
        © 2026 SportNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
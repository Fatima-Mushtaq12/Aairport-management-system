// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-8 shadow-inner">
      <div className="container mx-auto text-center">
        <p className="text-lg mb-2">&copy; {new Date().getFullYear()} Airport Management System. All rights reserved.</p>
        <p className="text-sm">Contact: info@airportsystem.com | Phone: +123 456 7890</p>
        <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a>
          <span className="text-gray-400">|</span>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
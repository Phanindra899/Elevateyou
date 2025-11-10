import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {/* Updated to use the logo image */}
              <img src="/images/elevateyou_logo.png" alt="ELEVATEYOU Logo" className="h-10 w-auto" />
            </div>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Home</a>
            <a href="#services" className="text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Services</a>
            <a href="#portfolio" className="text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Portfolio</a>
            <a href="#pricing" className="text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Pricing</a>
            <a href="#contact" className="bg-[#1E90FF] text-white px-4 py-2 rounded-md font-medium hover:bg-blue-600">
              Contact Us
            </a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[#1E90FF] focus:outline-none"
            >
              <svg 
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg 
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-lg`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#home" className="block text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Home</a>
          <a href="#services" className="block text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Services</a>
          <a href="#portfolio" className="block text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Portfolio</a>
          <a href="#pricing" className="block text-gray-700 hover:text-[#1E90FF] px-3 py-2 font-medium">Pricing</a>
          <a href="#contact" className="block bg-[#1E90FF] text-white px-4 py-2 rounded-md font-medium hover:bg-blue-600 mx-3 my-2">
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

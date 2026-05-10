import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Left Section */}
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="text-xl font-bold">Job Hunt</h2>
            <p className="text-sm text-gray-500">
              © 2024 Your Company. All rights reserved.
            </p>
          </div>

          {/* Right Section (Social Icons) */}
          <div className="flex space-x-4">
            
            {/* Facebook */}
            <a
              href="https://facebook.com"
              className="text-gray-600 hover:text-gray-900 transition"
              aria-label="Facebook"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M22 12a10 10 0 10-11.63 9.87v-6.99H7.9V12h2.47V9.8c0-2.43 1.45-3.78 3.67-3.78 1.06 0 2.16.19 2.16.19v2.38h-1.22c-1.2 0-1.57.75-1.57 1.52V12h2.67l-.43 2.88h-2.24v6.99A10 10 0 0022 12z" />
              </svg>
            </a>

            {/* Twitter */}
            <a
              href="https://twitter.com"
              className="text-gray-600 hover:text-gray-900 transition"
              aria-label="Twitter"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M24 4.56c-.88.39-1.82.65-2.8.77a4.9 4.9 0 002.15-2.7 9.72 9.72 0 01-3.1 1.18 4.88 4.88 0 00-8.3 4.45A13.87 13.87 0 011.67 3.15a4.88 4.88 0 001.51 6.51 4.86 4.86 0 01-2.2-.6v.06a4.88 4.88 0 003.91 4.78 4.9 4.9 0 01-2.19.08 4.88 4.88 0 004.56 3.38A9.8 9.8 0 010 19.54a13.82 13.82 0 007.5 2.2c9 0 13.92-7.46 13.92-13.93 0-.21 0-.42-.02-.63A9.94 9.94 0 0024 4.56z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              className="text-gray-600 hover:text-gray-900 transition"
              aria-label="LinkedIn"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.6v2.2h.05c.5-.95 1.75-2.2 3.6-2.2 3.85 0 4.55 2.55 4.55 5.85V24h-4v-8.4c0-2-.05-4.55-2.8-4.55-2.8 0-3.2 2.2-3.2 4.4V24h-4V8z" />
              </svg>
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon } from 'lucide-react';
import logo from "../assets/logo.png"
const Footer = () => {
  return (
    <footer className="border-t border-neutral-300 bg-[#f7f7f5] px-6 lg:px-12 py-12 mt-auto">
      <div className="max-w-5xl flex flex-col md:flex-row justify-between items-start md:items-end gap-10">

        {/* Left Section: Company Identity & Required Details */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <img src={logo} className='h-12' alt="" />              <span className="text-xl font-bold tracking-tight text-black">
              DeepScale
            </span>
          </div>

          {/* Mandatory Details - Increased to text-sm for better readability */}
          <div className="text-sm text-neutral-600 space-y-1.5">
            <p className="font-bold text-neutral-900 uppercase tracking-wide">
              DEEPSCALE PRIVATE LIMITED
            </p>
            <p>Kehar Pora Kokernag, Anantnag, Nambal,</p>
            <p>Baramulla, Nambal, Jammu & Kashmir, India, 192125.</p>
            <p className="mt-3 font-medium text-neutral-800">contact@deepscalesoftserves.in</p>
          </div>
        </div>

        {/* Right Section: Split Legal Links */}
        <div className="flex flex-col gap-4 text-sm text-neutral-600 md:text-right">

          {/* Links increased to text-sm */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <Link
              to="/privacy-policy"
              className="hover:text-black transition-colors font-semibold text-neutral-800 underline underline-offset-4"
            >
              PRIVACY POLICY
            </Link>
            <Link
              to="/terms"
              className="hover:text-black transition-colors font-semibold text-neutral-800 underline underline-offset-4"
            >
              TERMS OF USE
            </Link>
          </div>

          <p className="mt-2">© 2026 DeepScale Private Limited.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
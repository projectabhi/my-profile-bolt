import { Zap } from "lucide-react";
import { memo } from "react";
import SocialLinks from "./SocialLinks";

const Footer = memo(() => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-gray-800 text-white py-12 mt-4">
      {/* Gradient accent line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500" />
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center items-center space-x-2 mb-4">
          <Zap className="w-6 h-6 text-yellow-400" />
          <span className="text-lg font-semibold">Built with passion</span>
        </div>
        <div className="flex justify-center space-x-4 mb-5">
          <SocialLinks />
        </div>
        <p className="text-gray-400">
          © {year} Abhijit Dey. All rights reserved. Crafted with React &
          Tailwind CSS.
        </p>
      </div>
    </footer>
  );
});

export default Footer;
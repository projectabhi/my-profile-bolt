import profilePic from "../assets/profile_pic.jpg";
import SocialLinks from "./SocialLinks";
import Typewriter from "./Typewriter";
import { memo } from "react";

const roles = [
  "Full Stack Engineer",
  "React & TypeScript",
  "Cloud on AWS",
  "Problem Solver",
];

const Header = memo(() => {
  return (
    <div
      className="flex items-center justify-between max-w-4xl mx-auto"
      style={{ animation: "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both" }}
    >
      <div className="flex items-center space-x-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-white/80 shadow-xl transform hover:scale-110 hover:rotate-2 transition-transform duration-300">
            <img
              src={profilePic}
              alt="Abhijit Dey"
              className="w-full h-full object-cover"
            />
          </div>
          <span
            className="pulse-ring absolute -bottom-1 -right-1 block h-5 w-5 rounded-full border-2 border-white bg-green-400"
            title="Available for work"
            aria-label="Available for work"
          />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-static mb-1 tracking-tight">
            Abhijit Dey
          </h1>
          <p className="text-lg text-blue-100 min-h-[1.75rem]">
            <Typewriter phrases={roles} />
          </p>
        </div>
      </div>
      <div className="hidden md:flex space-x-4">
        <SocialLinks />
      </div>
    </div>
  );
});
export default Header;
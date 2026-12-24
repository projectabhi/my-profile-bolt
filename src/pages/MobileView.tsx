import { memo } from "react";
import SocialLinks from "../components/SocialLinks";

const MobileView = memo(() => {
  return (
    <div className="flex md:hidden justify-center space-x-4 mt-6">
      <SocialLinks />
    </div>
  );
});

export default MobileView;
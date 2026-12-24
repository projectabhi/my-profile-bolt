import { memo } from "react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";
import WhatsappIcon from "./WhatsappIcon";

const socials = [
  { name: "GitHub", href: "https://github.com/projectabhi", Icon: GithubIcon },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/abhijit-dey-64558553",
    Icon: LinkedinIcon,
  },
  { name: "WhatsApp", href: "https://wa.me/9851881748", Icon: WhatsappIcon },
];

/**
 * Renders the three social icons as accessible external links.
 * Intended to sit inside a flex container (spacing handled by the parent).
 */
const SocialLinks = memo(() => {
  return (
    <>
      {socials.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 hover:shadow-lg hover:shadow-white/10"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </>
  );
});

export default SocialLinks;
import { memo } from "react";

/**
 * Decorative animated gradient orbs for the hero section.
 * Purely visual — hidden from assistive tech and pointer events.
 */
const HeroBackground = memo(() => {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="orb orb-1 -top-24 -left-24 h-96 w-96 bg-blue-600/60" />
      <div className="orb orb-2 top-1/3 -right-20 h-80 w-80 bg-purple-600/50" />
      <div className="orb orb-3 -bottom-32 left-1/3 h-72 w-72 bg-cyan-500/40" />
      {/* Fine grid overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)",
        }}
      />
    </div>
  );
});

export default HeroBackground;
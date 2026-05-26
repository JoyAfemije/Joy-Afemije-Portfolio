import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  return (
    <div id="home" className="relative flex flex-col h-full w-full min-h-screen overflow-hidden">
      {/* Black-hole video background (rotated for the upward-glow effect) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      {/* Radial gold glow */}
      <div
        className="absolute pointer-events-none -z-10"
        style={{
          width: 600,
          height: 600,
          top: "15%",
          left: "-8%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)",
        }}
      />

      <HeroContent />
    </div>
  );
};

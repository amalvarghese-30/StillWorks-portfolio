import HeroBackground from "./HeroBackground";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden hero-gradient">
      <HeroBackground />
      <div className="container mx-auto px-6 md:px-12 pt-24">
        <div className="max-w-5xl">
          {/* Overline */}
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-8 font-body">
            Stillworks Studio
          </p>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-[0.9] text-foreground">
            We build <span className="text-gradient">automation-powered</span>
            <br />
            websites that convert.
          </h1>

          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground font-body">
            Smart websites and digital systems designed to reduce manual work,
            capture leads automatically, and scale your business faster.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#contact"
              className="px-6 py-3 bg-foreground text-background rounded-lg font-display font-semibold hover:opacity-90 transition"
            >
              Start a Project
            </a>
            <a
              href="#work"
              className="px-6 py-3 border border-border rounded-lg font-display font-semibold hover:border-foreground transition"
            >
              View Work
            </a>
          </div>

          {/* Divider line */}
          <div className="h-px bg-foreground/20 my-10" />

          {/* Subtitle */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <p className="text-lg md:text-xl text-muted-foreground max-w-md font-body font-light leading-relaxed">
              Increase conversions and reduce manual work with custom web development and marketing automation systems.
            </p>
            <a
              href="#work"
              className="group flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-foreground font-medium"
            >
              View our work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Trust badge */}
          <div className="mt-12 pt-8 border-t border-border/50 flex flex-wrap gap-8 justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-background" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-body">
                Trusted by 30+ companies
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-sm text-muted-foreground font-body">
                ⚡ 20+ hours saved/week
              </span>
              <span className="text-sm text-muted-foreground font-body">
                📈 +47% avg. conversion
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-6 md:left-12 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-foreground/30" />
      </div>
    </section>
  );
};

export default Hero;

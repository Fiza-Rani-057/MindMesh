import heroImg from "../assets/Heroo.png";

const Hero = ({ isDark = true }) => {
  return (
    <section
      id="home"
      className={`relative overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#160B10] text-[#FAF8F5]" : "bg-[#FAF8F5] text-[#120B0E]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-7">
            {/* Rating Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border ${
                isDark
                  ? "bg-[#261018] border-[#881337]/50 text-[#FAF8F5]/90"
                  : "bg-[#F7EDEA] border-[#881337]/20 text-[#5C0E26]"
              }`}
            >
              <span className="tracking-tighter text-[#E2A89C]">★★★★★</span>
              <span>5.0 Rated Neural Workspace</span>
            </div>

            {/* Heading */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight ${
                isDark ? "text-[#FAF8F5]" : "text-[#120B0E]"
              }`}
            >
              <span className="text-[#E2A89C]">Interconnect</span> Your
              Thinking.
              <br />
              Your Ideas, Meshed.
            </h1>

            {/* Description */}
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-xl ${
                isDark ? "text-[#FAF8F5]/75" : "text-[#2A1A20]/80"
              }`}
            >
              The collaborative neural knowledge base for teams. Auto-link
              notes, files, and thoughts instantly into a unified web of
              intelligence.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#cta"
                className={`px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-300 shadow-sm ${
                  isDark
                    ? "bg-[#E2A89C] text-[#120B0E] hover:bg-[#ecc0b6]"
                    : "bg-[#881337] text-[#FAF8F5] hover:bg-[#6b0f2b]"
                }`}
              >
                Start Free Trial
              </a>

              <a
                href="#how-it-works"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold border transition-all duration-300 ${
                  isDark
                    ? "border-[#E2A89C]/40 text-[#FAF8F5] hover:bg-[#E2A89C]/10"
                    : "border-[#881337]/35 text-[#5C0E26] hover:bg-[#881337]/10"
                }`}
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Small Text */}
            <p
              className={`text-xs ${
                isDark ? "text-[#FAF8F5]/55" : "text-[#2A1A20]/65"
              }`}
            >
              No credit card required • 14-day free trial
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div
              className={`absolute -inset-3 rounded-3xl blur-2xl opacity-30 pointer-events-none ${
                isDark ? "bg-[#881337]" : "bg-[#E2A89C]"
              }`}
            />

            {/* Right Image */}
            <div className="relative flex items-center justify-center">
              <img
                src={heroImg}
                alt="MindMesh Neural Workspace"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Offer Banner */}
      <div className="w-full bg-[#881337] text-[#FAF8F5] py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-center">
          <span className="text-[#E2A89C]">⚡</span>

          <span className="font-bold tracking-wide uppercase">
            Limited Time Offer:
          </span>

          <span className="text-[#FAF8F5]/95">
            Get 20% off all team plans for 12 months
          </span>

          <span className="hidden sm:inline text-[#FAF8F5]/50">•</span>

          <a
            href="#cta"
            className="text-[#E2A89C] hover:underline font-semibold"
          >
            Claim Offer Now →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

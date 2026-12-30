import { BsChevronRight } from 'react-icons/bs';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[100vh] flex items-center pt-20 overflow-hidden bg-darkBg"
    >
      {/* Background Image, Gradient Overlay, and Angled Cut */}
      <div
        className="hero-bg-wrap absolute inset-0 z-0 w-full h-full bg-darkBg"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)' }}
      >
        {/* bg-top / md:bg-[center_15%] keeps your head framed instead of cropped */}
        <div
          className="absolute inset-0 bg-cover bg-top md:bg-[center_15%] bg-no-repeat"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        ></div>

        {/* Stronger left-side gradient for crisp text contrast, softer on the right */}
        <div className="hero-overlay-left absolute inset-0 bg-gradient-to-r from-darkBg via-darkBg/85 to-darkBg/30"></div>
        <div className="hero-overlay-bottom absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-darkBg/40"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="w-full md:w-2/3 lg:w-1/2 text-center md:text-left">
          <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm text-cyanAccent mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyanAccent animate-pulse"></span>
            Available for projects
          </div>

          <p className="text-lg md:text-xl font-medium text-gray-300 mb-1">
            Hi, I&apos;m
          </p>
          <h1 className="text-5xl md:text-7xl font-cursive text-cyanAccent mb-3 leading-tight">
            Smith Ranjan,
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Fullstack Developer
          </h2>
          <p className="text-gray-300 mb-9 max-w-md mx-auto md:mx-0 text-base md:text-lg leading-relaxed">
            I build fast, responsive websites and scalable web applications tailored to modern businesses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#portfolio"
              className="bg-primary hover:bg-purple-600 text-white font-medium px-8 py-3.5 rounded-lg flex items-center justify-center shadow-lg shadow-primary/25 transition duration-300"
            >
              Explore Projects <BsChevronRight className="ml-2" />
            </a>

            <a
              href="#contact"
              className="hero-secondary-btn bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white text-white font-medium px-8 py-3.5 rounded-lg flex items-center justify-center backdrop-blur-sm transition duration-300"
            >
              Contact Me <BsChevronRight className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
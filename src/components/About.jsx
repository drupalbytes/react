import { useState, useEffect, useRef } from 'react';
import { BsPersonFill, BsBriefcaseFill, BsCheckCircleFill } from 'react-icons/bs';

const stats = [
  {
    icon: <BsPersonFill className="text-primary text-2xl" />,
    target: 10,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    icon: <BsBriefcaseFill className="text-cyanAccent text-2xl" />,
    target: 100,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    icon: <BsCheckCircleFill className="text-emerald-400 text-2xl" />,
    target: 100,
    suffix: '%',
    label: 'Client Satisfaction',
  },
];

const Counter = ({ target, suffix, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 1800; // animation duration in ms
    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutQuart for a smooth slowdown at the end
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [start, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Title with Side Gradient Lines */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
        </div>
        <p className="text-gray-400">Let me introduce myself</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        {/* Left Bio */}
        <div className="lg:w-1/2 text-center lg:text-left space-y-4">
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            I&apos;m a passionate <span className="text-white font-semibold">Fullstack Developer</span> with over a decade of experience building fast, interactive, and responsive websites.
          </p>
          <p className="text-gray-400 leading-relaxed">
            From custom <span className="text-gray-200">React &amp; Tailwind</span> frontends to scalable <span className="text-gray-200">Drupal, WordPress &amp; Sanity CMS</span> platforms, I focus on clean code, smooth performance, and turning business ideas into real digital products.
          </p>
        </div>

        {/* Right Stats Cards */}
        <div
          ref={statsRef}
          className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-cardBg border border-gray-800/80 hover:border-primary/60 p-6 rounded-2xl shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-3 p-3 rounded-xl bg-white/[0.04] border border-white/5 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <h4 className="text-2xl md:text-3xl font-bold text-white mb-1 tabular-nums">
                <Counter
                  target={stat.target}
                  suffix={stat.suffix}
                  start={hasAnimated}
                />
              </h4>
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
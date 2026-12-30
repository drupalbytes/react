import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah J.",
    role: "Founder, TechFlow",
    content: "Smith is an absolute professional. He took our complex requirements and turned them into a seamless, high-performing web application.",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    rating: 5
  },
  {
    id: 2,
    name: "Mike C.",
    role: "CTO, NextGen Systems",
    content: "His expertise in React helped us scale our platform 3x faster than expected. Highly recommended for any serious project.",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    rating: 5
  },
  {
    id: 3,
    name: "Amanda R.",
    role: "Digital Director, BrightSpark Agency",
    content: "Smith migrated our entire legacy site to Drupal flawlessly. The performance improvements were immediate and the content team loves the new admin experience.",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    rating: 5
  },
  {
    id: 4,
    name: "David L.",
    role: "CEO, CreativeHub",
    content: "We needed a complex WordPress multisite setup and Smith delivered beyond expectations. Clean code, great documentation, and zero downtime during launch.",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    rating: 5
  },
  {
    id: 5,
    name: "Priya M.",
    role: "Product Manager, StudioX",
    content: "Smith set up our Sanity CMS and built a fully custom studio experience for our editors. The structured content approach has transformed how our team works.",
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    rating: 5
  },
  {
    id: 6,
    name: "Chris B.",
    role: "CTO, LaunchPad Inc.",
    content: "Smith built our entire backend API with Strapi in record time. The flexibility of the content types and role-based permissions saved us months of custom development.",
    avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    rating: 5
  },
  {
    id: 7,
    name: "Lisa T.",
    role: "Founder, GrowthLoop",
    content: "Our MERN stack application went from concept to production in just 6 weeks. Smith's full-stack expertise meant seamless communication between frontend and backend throughout.",
    avatar: "https://randomuser.me/api/portraits/women/7.jpg",
    rating: 5
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Autoplay every 5 seconds, pauses on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title with Side Gradient Lines */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Testimonials</h2>
            <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
          </div>
          <p className="text-gray-400">What My Clients Say</p>
        </div>

        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Testimonial Card */}
          <div className="bg-cardBg border border-gray-800/80 hover:border-primary/50 transition-colors duration-300 p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-2xl min-h-[280px] flex flex-col justify-center">
            {/* Subtle Quote Icon Inside Card */}
            <Quote
              size={110}
              className="absolute top-6 left-6 text-white/[0.03] pointer-events-none"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Stars */}
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-gray-200 italic leading-relaxed mb-8 max-w-2xl">
                "{current.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                />
                <div className="text-left">
                  <h4 className="text-white font-bold">{current.name}</h4>
                  <p className="text-purple-400 text-sm">{current.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls: Prev | Pill Dots | Next */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-full bg-cardBg border border-gray-700 text-gray-300 hover:text-white hover:border-primary transition"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-6 bg-primary'
                      : 'w-2 bg-gray-600 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="p-2.5 rounded-full bg-cardBg border border-gray-700 text-gray-300 hover:text-white hover:border-primary transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
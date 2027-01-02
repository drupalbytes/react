import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const projects = [
  {
    title: 'Pathshala Fee Management Portal',
    category: 'Education / School Fee Collection & Admin Dashboard',
    img: '/fee-pathshala.jpg',
    link: 'https://fee.pathshalacoaching.org/',
    tech: ['React', 'Tailwind', 'Supabase', 'SheetJS'],
  },
  {
    title: 'Mount Valley Prep. School',
    category: 'Education / Residential School & Entrance Exam Prep',
    img: '/mountvalley.png',
    link: 'https://mountvalleyprepschool.com/',
    tech: ['React', 'Tailwind', 'Sanity'],
  },
  {
    title: 'Pathshala Preparatory Public School',
    category: 'Education / Preparatory Public School & Coaching',
    img: '/pathshala.png',
    link: 'https://pathshalacoaching.org/',
    tech: ['React', 'Tailwind', 'Sanity'],
  },
  {
    title: 'Biocius Pharmaceuticals',
    category: 'Pharmaceutical / Corporate Website & Healthcare Solutions',
    img: '/biocius.png',
    link: 'https://biociuspharma.com/',
    tech: ['React', 'Tailwind', 'Sanity'],
  },
  {
    title: 'Smilemax Dental Clinic',
    category: 'Healthcare / Dental Care & Cosmetic Dentistry',
    img: '/smilemax.png',
    link: 'https://thesmilemax.com/',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    title: 'The Emerald Hotel & Banquets',
    category: 'Hospitality / Hotel & Event Banquets',
    img: '/emerald.png',
    link: 'https://hotelemeraldmuzaffarpur.com/',
    tech: ['Drupal', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Delve Delegates',
    category: 'Corporate Services / Executive Search & Legal Stamping',
    img: '/delve.png',
    link: 'https://www.delvedelegates.com/',
    tech: ['React', 'Tailwind'],
  },
  {
    title: 'Bone and Spine Clinic',
    category: 'Healthcare / Orthopedics & Spine Care',
    img: '/bonespine.png',
    link: 'https://bonenspine.com/',
    tech: ['Drupal', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Zexana Pharma',
    category: 'Pharmaceutical / Manufacturing & Healthcare Solutions',
    img: '/zexana.png',
    link: 'https://zexanapharma.com/',
    tech: ['Drupal', 'CSS', 'HTML', 'JavaScript', 'PHP', 'MySQL'],
  },
];

const Portfolio = () => {
  const swiperRef = useRef(null);

  return (
    <section
      id="portfolio"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center"
    >
      {/* Matching pill-shaped active pagination dot */}
      <style>{`
        .portfolio-pagination .swiper-pagination-bullet {
          background: #4b5563;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .portfolio-pagination .swiper-pagination-bullet-active {
          background: #8b5cf6;
          width: 24px;
          border-radius: 9999px;
        }
      `}</style>

      {/* Section Title with Side Gradient Lines */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Portfolio</h2>
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
        </div>
        <p className="text-gray-400">Some of My Recent Work</p>
      </div>

      <Swiper
        modules={[Pagination, Navigation]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={28}
        slidesPerView={1}
        pagination={{
          clickable: true,
          el: '.portfolio-pagination',
        }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="py-4"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index} className="!h-auto flex">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col w-full h-full"
            >
              <div className="bg-cardBg rounded-xl overflow-hidden shadow-lg border border-gray-800/80 hover:border-primary/60 text-left flex flex-col h-full hover:-translate-y-1.5 transition-all duration-300">
                {/* Uniform fixed height image container for all cards */}
                <div className="relative w-full h-56 shrink-0 overflow-hidden bg-slate-900">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-darkBg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-lg">
                      Visit Live Site <FiExternalLink />
                    </span>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-1 line-clamp-1 group-hover:text-cyanAccent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {project.category}
                  </p>

                  {/* Tech stack pills pushed to bottom for consistent alignment */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((item, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-gray-700/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Clean bottom controls: Prev | Pagination Dots | Next */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous project"
          className="p-2.5 rounded-full bg-cardBg border border-gray-700 text-gray-300 hover:text-white hover:border-primary transition"
        >
          <FiChevronLeft size={20} />
        </button>

        <div className="portfolio-pagination !w-auto flex items-center justify-center" />

        <button
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next project"
          className="p-2.5 rounded-full bg-cardBg border border-gray-700 text-gray-300 hover:text-white hover:border-primary transition"
        >
          <FiChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default Portfolio;
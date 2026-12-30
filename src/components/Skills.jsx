import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { BsFiletypeHtml, BsFiletypeCss, BsBraces } from 'react-icons/bs';
import { FaReact, FaWordpress, FaDrupal, FaPhp } from 'react-icons/fa';
import { SiMysql, SiSanity, SiStrapi, SiTailwindcss } from 'react-icons/si';

const skillsData = [
  { name: 'Drupal', category: 'CMS', icon: <FaDrupal size={40} className="text-blue-600" />, glow: 'group-hover:shadow-blue-600/20' },
  { name: 'HTML', category: 'Frontend', icon: <BsFiletypeHtml size={40} className="text-orange-500" />, glow: 'group-hover:shadow-orange-500/20' },
  { name: 'CSS', category: 'Frontend', icon: <BsFiletypeCss size={40} className="text-blue-500" />, glow: 'group-hover:shadow-blue-500/20' },
  { name: 'JavaScript', category: 'Frontend', icon: <BsBraces size={40} className="text-yellow-400" />, glow: 'group-hover:shadow-yellow-400/20' },
  { name: 'Sanity', category: 'CMS', icon: <SiSanity size={40} className="text-red-500" />, glow: 'group-hover:shadow-red-500/20' },
  { name: 'React', category: 'Frontend', icon: <FaReact size={40} className="text-cyan-400" />, glow: 'group-hover:shadow-cyan-400/20' },
  { name: 'Tailwind', category: 'Frontend', icon: <SiTailwindcss size={40} className="text-teal-400" />, glow: 'group-hover:shadow-teal-400/20' },
  { name: 'WordPress', category: 'CMS', icon: <FaWordpress size={40} className="text-blue-500" />, glow: 'group-hover:shadow-blue-500/20' },
  { name: 'PHP', category: 'Backend', icon: <FaPhp size={40} className="text-indigo-400" />, glow: 'group-hover:shadow-indigo-400/20' },
  { name: 'MySQL', category: 'Backend', icon: <SiMysql size={40} className="text-sky-400" />, glow: 'group-hover:shadow-sky-400/20' },
  { name: 'Strapi', category: 'CMS', icon: <SiStrapi size={40} className="text-purple-500" />, glow: 'group-hover:shadow-purple-500/20' },
];

const categories = ['All', 'Frontend', 'CMS', 'Backend'];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-16 bg-darkBg px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      {/* Custom style for modern pill-shaped active pagination dot */}
      <style>{`
        .skills-pagination .swiper-pagination-bullet {
          background: #4b5563;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .skills-pagination .swiper-pagination-bullet-active {
          background: #8b5cf6;
          width: 24px;
          border-radius: 9999px;
        }
      `}</style>

      {/* Section Title with Side Gradient Lines */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">My Skills</h2>
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
        </div>
        <p className="text-gray-400">Technologies &amp; Tools I Work With</p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition duration-300 ${
              activeCategory === category
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'bg-cardBg text-gray-400 border border-gray-800 hover:text-white hover:border-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <Swiper
        key={activeCategory}
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={2}
        loop={filteredSkills.length > 5}
        pagination={{
          clickable: true,
          el: '.skills-pagination',
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        className="py-3"
      >
        {filteredSkills.map((skill, index) => (
          <SwiperSlide key={index}>
            <div
              className={`group bg-cardBg py-8 px-4 rounded-xl flex flex-col items-center justify-center shadow-lg border border-gray-800/80 hover:border-primary/60 hover:-translate-y-1.5 transition-all duration-300 ${skill.glow}`}
            >
              <div className="mb-4 p-3 rounded-lg bg-white/[0.03] group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-white font-semibold tracking-wide">{skill.name}</h3>
              <span className="text-xs text-gray-500 mt-1">{skill.category}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination positioned cleanly below the cards */}
      <div className="skills-pagination flex justify-center mt-8" />
    </section>
  );
};

export default Skills;
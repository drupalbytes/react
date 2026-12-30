import React from 'react';
import { Layout, Server, Code2, BarChart } from 'lucide-react';

const services = [
  {
    title: 'UI/UX Design',
    description: 'Creating intuitive, clean, and engaging digital experiences tailored to your users.',
    icon: <Layout size={32} className="text-purple-400" />,
    iconBg: 'bg-purple-500/10 border-purple-500/20',
    glow: 'hover:shadow-purple-500/15',
  },
  {
    title: 'API Integration',
    description: 'Connecting your frontend seamlessly to robust, secure backend services and CMS APIs.',
    icon: <Server size={32} className="text-blue-400" />,
    iconBg: 'bg-blue-500/10 border-blue-500/20',
    glow: 'hover:shadow-blue-500/15',
  },
  {
    title: 'Frontend Development',
    description: 'Building fast, responsive, and scalable web applications using modern frameworks.',
    icon: <Code2 size={32} className="text-emerald-400" />,
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    glow: 'hover:shadow-emerald-500/15',
  },
  {
    title: 'Performance Optimization',
    description: 'Improving load times, SEO, and overall web performance for a smoother user experience.',
    icon: <BarChart size={32} className="text-rose-400" />,
    iconBg: 'bg-rose-500/10 border-rose-500/20',
    glow: 'hover:shadow-rose-500/15',
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-16 bg-darkBg px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center"
    >
      {/* Section Title with Side Gradient Lines */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Services</h2>
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
        </div>
        <p className="text-gray-400">What I Can Do For You</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`group bg-cardBg p-8 rounded-2xl border border-gray-800/80 hover:border-primary/60 shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center h-full ${service.glow}`}
          >
            <div
              className={`mb-5 p-4 rounded-xl border ${service.iconBg} group-hover:scale-110 transition-transform duration-300`}
            >
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyanAccent transition-colors">
              {service.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
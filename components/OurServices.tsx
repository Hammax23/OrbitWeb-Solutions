'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function OurServices() {
  const [showAll, setShowAll] = useState(false);

  const services = [
    {
      title: "Web Development",
      description: "Build modern, responsive websites and web applications with cutting-edge technologies for optimal performance and user experience.",
      image: "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-application-design-cartoon-illustration_107791-3863.jpg"
    },
    {
      title: "Mobile App Development",
      description: "Create powerful native and cross-platform mobile applications for iOS and Android with seamless functionality and beautiful UI.",
      image: "https://img.freepik.com/free-vector/app-development-illustration_52683-47931.jpg"
    },
    {
      title: "Cloud Solutions",
      description: "Leverage scalable cloud infrastructure and services for secure data storage, processing, and advanced computing capabilities.",
      image: "https://img.freepik.com/free-vector/cloud-services-isometric-composition-with-big-cloud-computing-infrastructure-elements-connected-with-dashed-lines-vector-illustration_1284-30495.jpg"
    },
    {
      title: "AI/ML Solutions",
      description: "Implement intelligent automation, predictive analytics, and machine learning models to drive data-driven business decisions.",
      image: "https://img.freepik.com/free-vector/artificial-intelligence-ai-robot-gives-recommendation-machine-learning-technology_107791-2224.jpg"
    },
    {
      title: "DevOps & CI/CD",
      description: "Streamline development workflows with automated testing, continuous integration, and seamless deployment pipelines.",
      image: "https://img.freepik.com/free-vector/devops-team-abstract-concept-illustration_335657-3406.jpg"
    },
    {
      title: "UI/UX Design",
      description: "Design beautiful, intuitive user interfaces and experiences that engage users and enhance brand identity with modern aesthetics.",
      image: "https://img.freepik.com/free-vector/designer-team-concept-illustration_114360-7499.jpg"
    },
    {
      title: "E-commerce Solutions",
      description: "Build robust online stores with secure payment gateways, inventory management, and personalized shopping experiences.",
      image: "https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg"
    },
    {
      title: "Custom Software Development",
      description: "Develop tailored enterprise software solutions that perfectly align with your unique business processes and requirements.",
      image: "https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg"
    },
    {
      title: "IT Consulting",
      description: "Get expert guidance on technology strategy, digital transformation, system architecture, and IT infrastructure planning.",
      image: "https://img.freepik.com/free-vector/business-team-discussing-ideas-startup_74855-4380.jpg"
    },
    {
      title: "Maintenance & Support",
      description: "Ensure your systems run smoothly with 24/7 technical support, regular updates, bug fixes, and performance optimization.",
      image: "https://img.freepik.com/free-vector/customer-support-flat-design-illustration_23-2148889374.jpg"
    }
  ];

  const displayedServices = showAll ? services : services.slice(0, 6);

  return (
    <section className="relative py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-1/3 left-16 w-6 h-6 border-2 border-green-400/50" style={{ transform: 'rotate(45deg)' }}></div>
      <div className="absolute top-20 right-20 w-4 h-4 rounded-full border-2 border-gray-300"></div>
      <div className="absolute bottom-32 left-1/4 w-4 h-4 rounded-full border-2 border-purple-300"></div>
      <div className="absolute bottom-1/3 right-16 w-6 h-6 border-2 border-cyan-400/50" style={{ transform: 'rotate(45deg)' }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="flex justify-center mb-6">
            <div className="relative w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="absolute h-full w-16 bg-gradient-to-r from-green-300 via-green-400 to-green-300 rounded-full animate-slide-horizontal shadow-lg"></div>
            </div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            We provide comprehensive technology solutions to help your business grow and succeed in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedServices.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative w-full h-48 mb-6 overflow-hidden rounded-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center group-hover:text-cyan-600 transition-colors duration-300">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm text-center leading-relaxed">
                {service.description}
              </p>
              
              {/* Bottom accent line */}
              <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 rounded-full mx-auto transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* View More Button - Shiny Green */}
        {services.length > 6 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="group relative inline-flex items-center gap-3 bg-[#059065] hover:bg-[#047A54] text-white px-10 py-5 text-base font-semibold rounded-lg shadow-2xl hover:shadow-[#059065]/50 transition-all duration-500 transform hover:scale-105 overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              
              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-[#059065] rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              
              {/* Top shine */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-lg"></div>
              
              {/* Content */}
              <span className="relative z-10 flex items-center gap-3">
                <span className="font-semibold">
                  {showAll ? 'Show Less Services' : 'View More Services'}
                </span>
                <div className="transform group-hover:translate-y-1 transition-transform duration-300">
                  {showAll ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </span>
              
              {/* Corner decorations */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/30 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/30 rounded-bl-lg"></div>
              
              {/* Sparkle effects */}
              <div className="absolute top-2 right-8 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
              <div className="absolute bottom-3 left-12 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping" style={{ animationDelay: '0.2s' }}></div>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
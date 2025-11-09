'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProudProjects() {
  const projects = [
    {
      title: "Creative Solutions to Improve Your Business",
      category: "Web Development",
      description: "A comprehensive business management platform with advanced analytics and automation features.",
      image: "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-application-design-cartoon-illustration_107791-3863.jpg",
      tags: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Solve Business Challenges With IT",
      category: "IT Solutions",
      description: "Professional IT consulting platform helping businesses streamline their technology infrastructure.",
      image: "https://img.freepik.com/free-photo/business-people-working-together-project_23-2148817200.jpg",
      tags: ["Cloud", "DevOps", "Security"]
    },
    {
      title: "Superior Sound Tangible Quality",
      category: "E-commerce",
      description: "Modern e-commerce platform for audio equipment with seamless checkout and inventory management.",
      image: "https://img.freepik.com/free-photo/black-headphones-digital-device_53876-96805.jpg",
      tags: ["Next.js", "Stripe", "PostgreSQL"]
    },
    {
      title: "Cleaning Your Home and Office",
      category: "Mobile App",
      description: "On-demand cleaning service mobile application with real-time booking and tracking features.",
      image: "https://img.freepik.com/free-photo/person-taking-care-office-cleaning_23-2149374462.jpg",
      tags: ["React Native", "Firebase", "Maps API"]
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-12 h-12 rounded-full bg-pink-200/40"></div>
      <div className="absolute top-20 right-20 w-8 h-8 rounded-full bg-cyan-200/40"></div>
      <div className="absolute bottom-20 left-1/4 w-10 h-10 rounded-full bg-purple-200/30"></div>
      <div className="absolute bottom-32 right-1/3 w-6 h-6 border-2 border-cyan-300/50" style={{ transform: 'rotate(45deg)' }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Proud Projects That Make Us<br />Stand Out
          </h2>
          
          {/* Green animated line */}
          <div className="flex mb-6">
            <div className="relative w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="absolute h-full w-16 bg-gradient-to-r from-green-300 via-green-400 to-green-300 rounded-full animate-slide-horizontal shadow-lg"></div>
            </div>
          </div>

          <p className="text-gray-500 max-w-2xl text-base leading-relaxed">
            At WebOrbit Solution, our projects are a testament to our dedication and innovation. We take pride in delivering high-impact digital solutions that help our clients grow and thrive in an ever-evolving digital world. From custom websites to AI-powered automation, every project we undertake is built with precision, creativity, and purpose.
          </p>
        </div>

        {/* Projects Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevProject}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-12 h-12 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group hover:bg-cyan-500"
          >
            <svg className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextProject}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-12 h-12 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center group hover:bg-cyan-500"
          >
            <svg className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <span className="text-sm font-semibold text-gray-700">{project.category}</span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors duration-300 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-600 text-xs font-medium rounded-full border border-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Project Link */}
                  <button className="text-cyan-600 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                    View Project
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>

                {/* Bottom accent line */}
                <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 transition-all duration-500"></div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {[0, 1, 2, 3].map((dot) => (
              <button
                key={dot}
                onClick={() => setCurrentIndex(dot)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === dot
                    ? 'bg-cyan-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
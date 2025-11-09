"use client";
import WhatsAppButton from '@/components/WhatsAppButton';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ArrowRight, Zap, Target, Users, TrendingUp, Award, Lightbulb, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
          <div className="absolute -bottom-32 left-1/2 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24 relative">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-1 space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                  About WebOrbit Solutions
                </h1>
                <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"></div>
              </div>

              <div className="space-y-4 text-gray-600">
                <p className="text-lg leading-relaxed">
                 At WebOrbit Solutions, we transform ideas into intelligent digital experiences. Established in 2015, we’ve grown from a small tech initiative into a full-scale digital solutions company delivering cutting-edge web development, AI integrations, automation systems, and cloud-based business tools.
                </p>
                <p className="text-lg leading-relaxed">
                 Our mission is simple — to empower businesses with technology that drives growth, efficiency, and long-term impact. Whether it’s building scalable platforms, optimizing workflows, or creating seamless user interfaces, we approach every project with precision, creativity, and a results-driven mindset.
                </p>
                <p className="text-lg leading-relaxed">
                  We believe in collaboration over transactions — working closely with each client to understand their unique vision and deliver solutions that don’t just look good, but perform exceptionally well. From startups to enterprises, our portfolio spans diverse industries across the US,reflecting our commitment to global standards and local relevance.
                </p>
                <p className="text-lg leading-relaxed">
                  At the core of WebOrbit Solutions lies a passion for innovation, transparency, and excellence — values that have earned us lasting partnerships and measurable success for every client we serve.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="mailto:contact@weborbitsolution.com?subject=Get%20Started%20with%20WebOrbit%20Solutions"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="relative w-full h-96">
                <img
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Team collaboration"
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 lg:h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 lg:w-10 lg:h-10 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our History</h3>
              <p className="text-gray-600 leading-relaxed">
               Founded in 2015, WebOrbit Solutions began as a small team of passionate developers determined to make technology simpler and smarter for growing businesses. Over the years, we’ve evolved into a trusted digital partner, helping global brands and startups transform ideas into powerful online experiences.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 lg:w-10 lg:h-10 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to empower businesses through innovation, automation, and intelligence. We aim to bridge the gap between vision and execution by delivering technology solutions that are scalable, secure, and built to drive measurable growth.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 lg:w-10 lg:h-10 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Who We Are</h3>
              <p className="text-gray-600 leading-relaxed">
                We are a team of engineers, designers, and innovators united by one goal — to craft digital experiences that make a difference. With expertise in web development, AI solutions, and cloud automation, we combine creativity with technical precision to help our clients stay ahead in a digital-first world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">Our Core Values</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and define who we are as a company
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 group-hover:from-cyan-100 group-hover:to-blue-100 mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <Lightbulb className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-cyan-700 transition-colors">Innovation</h3>
              <p className="text-gray-600">We constantly push boundaries and explore new possibilities to deliver cutting-edge solutions.</p>
            </div>

            <div className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 group-hover:from-cyan-100 group-hover:to-blue-100 mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <Heart className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-cyan-700 transition-colors">Customer Focus</h3>
              <p className="text-gray-600">Your success is our success. We're committed to understanding and exceeding your expectations.</p>
            </div>

            <div className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 group-hover:from-cyan-100 group-hover:to-blue-100 mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <Award className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-cyan-700 transition-colors">Excellence</h3>
              <p className="text-gray-600">We maintain the highest standards in everything we do, from code quality to customer service.</p>
            </div>

            <div className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 group-hover:from-cyan-100 group-hover:to-blue-100 mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                <Zap className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-cyan-700 transition-colors">Impact</h3>
              <p className="text-gray-600">We're driven by a desire to make a meaningful difference in our clients' businesses and lives.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">Our Journey</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to industry leaders, here's how we've grown
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">2015</div>
                  <div className="w-1 h-24 bg-gradient-to-b from-cyan-500 to-blue-600 mt-4"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Founded</h3>
                  <p className="text-gray-600">Started with a vision to transform businesses through innovative technology solutions.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">2017</div>
                  <div className="w-1 h-24 bg-gradient-to-b from-cyan-500 to-blue-600 mt-4"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">First 100 Clients</h3>
                  <p className="text-gray-600">Reached a milestone of 100 successful projects across various industries.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">2020</div>
                  <div className="w-1 h-24 bg-gradient-to-b from-cyan-500 to-blue-600 mt-4"></div>
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Global Expansion</h3>
                  <p className="text-gray-600">Expanded operations to multiple countries and became a trusted global partner.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">2024</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Industry Leader</h3>
                  <p className="text-gray-600">Recognized as an industry leader with innovative solutions and exceptional service.</p>
                </div>
              </div>
            </div>

            <div className="relative w-full h-96 sm:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our journey"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

  <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-cyan-500 to-blue-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 lg:space-y-8 text-white">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Let&apos;s Build Something Amazing Together
            </h2>

            <p className="text-lg sm:text-xl lg:text-2xl opacity-95 max-w-3xl mx-auto font-medium">
              Ready to transform your business? Let's discuss how we can help you achieve your goals and drive growth.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 lg:gap-6 pt-6 lg:pt-8">
              <a
                href="mailto:contact@weborbitsolution.com?subject=Get%20in%20Touch%20with%20WebOrbit%20Solutions"
                className="group px-8 lg:px-10 py-4 lg:py-5 bg-white text-cyan-600 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      <WhatsAppButton/>
      </section>
      <Footer />
    </div>
  );
}

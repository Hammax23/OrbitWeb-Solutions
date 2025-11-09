'use client';

import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import type { Container, Engine } from 'tsparticles-engine';
// Note: using a simple anchor for mailto; removed Button import to avoid unused import
import TypewriterText from './TypewriterText';
import CompanyLogos from './CompanyLogos';

export default function HeroSection() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    console.log(container);
  }, []);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
        <Particles
          id="tsparticles"
          init={particlesInit}
          loaded={particlesLoaded}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            minHeight: '100vh',
            zIndex: 1
          }}
          options={{
            background: {
              color: {
                value: 'transparent',
              },
            },
            fullScreen: {
              enable: false,
              zIndex: 1
            },
            fpsLimit: 120,
            interactivity: {
              events: {
                onClick: {
                  enable: true,
                  mode: 'push',
                },
                onHover: {
                  enable: true,
                  mode: 'repulse',
                },
                resize: true,
              },
              modes: {
                push: {
                  quantity: 4,
                },
                repulse: {
                  distance: 200,
                  duration: 0.4,
                },
              },
            },
            particles: {
              color: {
                value: ['#3b82f6', '#10b981', '#06b6d4', '#8b5cf6'],
              },
              links: {
                color: '#3b82f6',
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
              },
              move: {
                direction: 'none',
                enable: true,
                outModes: {
                  default: 'bounce',
                },
                random: false,
                speed: 1,
                straight: false,
              },
              number: {
                density: {
                  enable: true,
                  area: 800,
                },
                value: 80,
              },
              opacity: {
                value: 0.5,
              },
              shape: {
                type: ['circle', 'triangle', 'square'],
              },
              size: {
                value: { min: 1, max: 5 },
              },
            },
            detectRetina: true,
          }}
        />

        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-pink-200/40 blur-xl animate-pulse" style={{ zIndex: 2 }}></div>
        <div className="absolute bottom-32 right-16 w-20 h-20 rounded-full bg-cyan-300/30 blur-xl animate-pulse" style={{ animationDelay: '1s', zIndex: 2 }}></div>
        <div className="absolute top-1/3 left-20 w-3 h-12 border-2 border-green-400/50 rounded-full animate-bounce" style={{ zIndex: 2 }}></div>
        <div className="absolute top-40 right-32 w-8 h-8 border-2 border-cyan-400/50 rounded-sm animate-spin" style={{ animationDuration: '8s', zIndex: 2 }}></div>
        <div className="absolute bottom-48 left-1/4 w-0 h-0 border-l-8 border-r-8 border-b-12 border-transparent border-b-green-400/40" style={{ zIndex: 2 }}></div>
        <div className="absolute top-1/2 right-20 w-6 h-6 border-2 border-purple-400/50" style={{ transform: 'rotate(45deg)', zIndex: 2 }}></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6 pt-20 lg:pt-0">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <TypewriterText />
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
                  We help businesses unlock their potential through innovative web development and AI-driven solutions. From crafting high-performance websites to integrating smart automation, we make technology work for you. Our mission is to provide accessible, efficient, and scalable solutions that drive measurable results and support your business growth every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <a
                  href="mailto:contact@weborbitsolution.com?subject=Start%20Your%20AI%20Journey%20with%20WebOrbit%20Solutions"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-[#06b6d4] to-[#3b82f6] hover:from-[#0891b2] hover:to-[#2563eb] text-white px-6 py-4 text-base rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  Start Your AI Journey
                </a>
              </div>
            </div>

            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>

                <div className="relative flex items-center justify-center">
                  <div className="absolute w-96 h-96 rounded-full border border-blue-300/30 animate-spin" style={{ animationDuration: '20s' }}></div>
                  <div className="absolute w-80 h-80 rounded-full border border-cyan-300/30 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>

                  <div className="relative w-64 h-96 bg-gradient-to-b from-white/90 to-blue-100/90 rounded-t-full shadow-2xl backdrop-blur-sm">
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center shadow-lg">
                      <div className="w-24 h-24 rounded-full bg-white/30 flex items-center justify-center">
                        <div className="w-8 h-8 bg-white/80 rounded-full"></div>
                      </div>
                    </div>

                    <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400/80 to-blue-500/80 shadow-xl"></div>
                  </div>

                  <div className="absolute -left-20 top-20 w-32 h-24 bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-blue-400 rounded"></div>
                      <div className="h-2 bg-blue-300 rounded w-3/4"></div>
                      <div className="h-2 bg-blue-300 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div className="absolute -right-20 top-32 w-32 h-24 bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-blue-400 rounded"></div>
                      <div className="h-2 bg-blue-300 rounded w-3/4"></div>
                      <div className="h-2 bg-blue-300 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div className="absolute -left-16 bottom-20 w-28 h-20 bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-blue-400 rounded"></div>
                      <div className="h-2 bg-blue-300 rounded w-2/3"></div>
                    </div>
                  </div>

                  <div className="absolute -right-24 bottom-32 w-32 h-24 bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-blue-400 rounded"></div>
                      <div className="h-2 bg-blue-300 rounded w-3/4"></div>
                      <div className="h-2 bg-blue-300 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div className="absolute top-0 left-1/4 w-16 h-16 bg-gradient-to-br from-blue-400/60 to-cyan-300/60 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-10 right-1/4 w-12 h-12 bg-gradient-to-br from-purple-400/60 to-blue-400/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2" style={{ zIndex: 10 }}>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>
      </section>
      <CompanyLogos/>
    </>
  );
}
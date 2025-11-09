import { PlusCircle } from 'lucide-react';
``

export default function FeaturedSolutions() {
  const solutions = [
    {
      title: 'CRM & ERP Systems',
      description: 'Streamline your business operations with integrated customer relationship and enterprise resource planning solutions tailored to your needs.',
      svg: (
        <svg className="w-16 h-16" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="15" width="60" height="50" rx="4" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <rect x="18" y="23" width="20" height="14" rx="2" fill="#06b6d4" opacity="0.8"/>
          <rect x="42" y="23" width="20" height="14" rx="2" fill="#22d3ee" opacity="0.7"/>
          <rect x="18" y="43" width="20" height="14" rx="2" fill="#22d3ee" opacity="0.7"/>
          <rect x="42" y="43" width="20" height="14" rx="2" fill="#06b6d4" opacity="0.8"/>
          <circle cx="28" cy="30" r="2" fill="white"/>
          <circle cx="52" cy="30" r="2" fill="white"/>
          <line x1="22" y1="50" x2="34" y2="50" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <line x1="46" y1="50" x2="58" y2="50" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M35 10 L40 5 L45 10" stroke="#0891b2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      )
    },
    {
      title: 'AI & Machine Learning Integration',
      description: 'Leverage cutting-edge artificial intelligence and machine learning technologies to automate processes and gain intelligent insights from your data.',
      svg: (
        <svg className="w-16 h-16" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="24" stroke="#0891b2" strokeWidth="2" fill="#e0f2fe"/>
          <circle cx="40" cy="40" r="16" stroke="#06b6d4" strokeWidth="2" fill="white"/>
          <circle cx="40" cy="40" r="6" fill="#0891b2"/>
          <circle cx="40" cy="16" r="4" fill="#22d3ee"/>
          <circle cx="40" cy="64" r="4" fill="#22d3ee"/>
          <circle cx="16" cy="40" r="4" fill="#22d3ee"/>
          <circle cx="64" cy="40" r="4" fill="#22d3ee"/>
          <circle cx="25" cy="25" r="3" fill="#06b6d4" opacity="0.7"/>
          <circle cx="55" cy="25" r="3" fill="#06b6d4" opacity="0.7"/>
          <circle cx="25" cy="55" r="3" fill="#06b6d4" opacity="0.7"/>
          <circle cx="55" cy="55" r="3" fill="#06b6d4" opacity="0.7"/>
          <line x1="40" y1="20" x2="40" y2="34" stroke="#0891b2" strokeWidth="1.5"/>
          <line x1="40" y1="46" x2="40" y2="60" stroke="#0891b2" strokeWidth="1.5"/>
          <line x1="20" y1="40" x2="34" y2="40" stroke="#0891b2" strokeWidth="1.5"/>
          <line x1="46" y1="40" x2="60" y2="40" stroke="#0891b2" strokeWidth="1.5"/>
        </svg>
      )
    },
    {
      title: 'Real-time Applications',
      description: 'Build responsive, live-updating applications that deliver instant data synchronization and seamless user experiences across all devices.',
      svg: (
        <svg className="w-16 h-16" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="20" width="56" height="40" rx="3" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <rect x="12" y="20" width="56" height="8" fill="#06b6d4"/>
          <circle cx="19" cy="24" r="1.5" fill="white"/>
          <circle cx="24" cy="24" r="1.5" fill="white"/>
          <circle cx="29" cy="24" r="1.5" fill="white"/>
          <path d="M25 38 L28 45 L35 32 L42 42 L48 35 L55 40" stroke="#0891b2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <circle cx="25" cy="38" r="2" fill="#22d3ee"/>
          <circle cx="28" cy="45" r="2" fill="#22d3ee"/>
          <circle cx="35" cy="32" r="2" fill="#22d3ee"/>
          <circle cx="42" cy="42" r="2" fill="#22d3ee"/>
          <circle cx="48" cy="35" r="2" fill="#22d3ee"/>
          <circle cx="55" cy="40" r="2" fill="#22d3ee"/>
          <circle cx="70" cy="18" r="6" fill="#0891b2"/>
          <circle cx="70" cy="18" r="3" fill="white"/>
          <path d="M68 16 L70 18 L73 15" stroke="#0891b2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      )
    },
    {
      title: 'API Development & Integration',
      description: 'Design and implement robust, scalable APIs that seamlessly connect your systems, third-party services, and enable smooth data flow.',
      svg: (
        <svg className="w-16 h-16" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="25" width="18" height="18" rx="2" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <rect x="47" y="25" width="18" height="18" rx="2" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <rect x="15" y="53" width="18" height="18" rx="2" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <rect x="47" y="53" width="18" height="18" rx="2" fill="#e0f2fe" stroke="#0891b2" strokeWidth="2"/>
          <circle cx="24" cy="34" r="3" fill="#06b6d4"/>
          <circle cx="56" cy="34" r="3" fill="#06b6d4"/>
          <circle cx="24" cy="62" r="3" fill="#06b6d4"/>
          <circle cx="56" cy="62" r="3" fill="#06b6d4"/>
          <circle cx="40" cy="40" r="6" fill="#0891b2"/>
          <line x1="33" y1="34" x2="36" y2="37" stroke="#22d3ee" strokeWidth="2"/>
          <line x1="47" y1="34" x2="44" y2="37" stroke="#22d3ee" strokeWidth="2"/>
          <line x1="33" y1="62" x2="36" y2="43" stroke="#22d3ee" strokeWidth="2"/>
          <line x1="47" y1="62" x2="44" y2="43" stroke="#22d3ee" strokeWidth="2"/>
          <path d="M37 40 L39 42 L43 38" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-to-bl from-blue-500/20 to-cyan-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-tr from-teal-500/20 to-blue-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-gradient-to-bl from-purple-500/10 to-pink-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-6000"></div>
      </div>

      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute top-10 left-1/4 w-12 h-12 border-2 border-cyan-400/40 rounded-lg opacity-0 animate-float-in" style={{ animation: 'floatIn 3s ease-in-out' }}></div>
      <div className="absolute top-1/3 right-1/4 w-10 h-10 border-2 border-blue-400/30 rounded-full opacity-0 animate-float-in" style={{ animation: 'floatIn 4s ease-in-out 0.5s both' }}></div>
      <div className="absolute bottom-1/4 left-1/3 w-8 h-8 border-2 border-teal-400/40 opacity-0 animate-float-in" style={{ animation: 'floatIn 3.5s ease-in-out 1s both', transform: 'rotate(45deg)' }}></div>
      <div className="absolute top-1/2 right-1/3 w-6 h-6 border border-cyan-400/30 rounded-full opacity-0 animate-float-in" style={{ animation: 'floatIn 4.5s ease-in-out 1.5s both' }}></div>
      <div className="absolute top-1/4 left-10 w-3 h-3 bg-cyan-400/40 rounded-full opacity-0 animate-float-in" style={{ animation: 'floatIn 5s ease-in-out 2s both' }}></div>
      <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-blue-400/30 rounded-full opacity-0 animate-float-in" style={{ animation: 'floatIn 4s ease-in-out 2.5s both' }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-gradient-to-r from-cyan-900/40 via-blue-900/40 to-cyan-900/40 border border-cyan-500/50 text-cyan-300 px-8 py-3 rounded-full text-sm font-semibold mb-8 relative overflow-hidden shadow-lg hover:shadow-xl hover:border-cyan-400/80 transition-all duration-300 backdrop-blur-sm">
            <span className="relative z-10 tracking-wide uppercase text-xs letter-spacing">What We Offer</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-shimmer"></div>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight drop-shadow-lg">
            Our Featured Solutions
          </h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
            <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          </div>

          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            Empowering businesses with innovative software solutions designed to drive growth,
            efficiency, and digital transformation in today's competitive landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-slate-700/50 hover:border-cyan-500/60 backdrop-blur-sm"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                boxShadow: 'inset 0 1px 0 rgba(148,163,184,0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex justify-center mb-8">
                  <div className="relative w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-cyan-500/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border border-cyan-500/30 group-hover:border-cyan-400/60">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                    <div className="relative transform group-hover:scale-110 transition-transform duration-500">
                      {solution.svg}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 text-center group-hover:text-cyan-300 transition-colors duration-300">
                  {solution.title}
                </h3>

                <p className="text-slate-400 text-sm text-center leading-relaxed mb-8 min-h-[80px] group-hover:text-slate-300 transition-colors duration-300">
                  {solution.description}
                </p>

                <div className="flex items-center justify-center">
                  <button className="flex items-center gap-2 text-cyan-400 font-semibold text-sm group-hover:gap-3 transition-all duration-300 hover:text-cyan-300">
                    <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" strokeWidth={2} />
                    Learn More
                  </button>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500 rounded-b-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(40px, -60px) scale(1.1);
          }
          50% {
            transform: translate(-30px, 30px) scale(0.95);
          }
          75% {
            transform: translate(20px, 40px) scale(1.05);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes floatIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(34, 211, 238, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.6);
          }
        }

        .animate-blob {
          animation: blob 10s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animation-delay-6000 {
          animation-delay: 6s;
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

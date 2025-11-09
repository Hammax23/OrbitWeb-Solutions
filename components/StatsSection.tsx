export default function StatsSection() {
  const stats = [
    {
      number: "2000+",
      label: "Successful Projects",
      color: "text-green-500"
    },
    {
      number: "70+",
      label: "Active Clients",
      color: "text-green-500"
    },
    {
      number: "15+",
      label: "Years of Enablement Experience",
      color: "text-green-500"
    },
    {
      number: "5+",
      label: "Countries Served",
      color: "text-green-500"
    }
  ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Dot Grid Pattern - INCREASED OPACITY */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, #059065 2px, transparent 2px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* World Map SVG - INCREASED OPACITY */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg">
          {/* North America */}
          <path d="M150 80 L250 70 L280 90 L300 85 L320 95 L340 90 L360 110 L380 105 L400 130 L380 150 L360 160 L340 180 L320 185 L300 190 L280 180 L260 185 L240 190 L220 200 L200 195 L180 200 L160 190 L150 170 L140 150 L130 130 L140 110 L150 90 Z" fill="#059065" fillOpacity="0.3" stroke="#059065" strokeWidth="2"/>
          
          {/* South America */}
          <path d="M280 250 L300 245 L320 255 L330 260 L340 280 L345 300 L340 320 L330 340 L320 360 L310 380 L300 390 L285 385 L270 380 L260 370 L255 350 L260 330 L265 310 L270 290 L275 270 Z" fill="#3b82f6" fillOpacity="0.3" stroke="#3b82f6" strokeWidth="2"/>
          
          {/* Europe */}
          <path d="M520 100 L540 95 L560 100 L580 105 L600 110 L615 120 L625 130 L630 145 L625 160 L615 170 L600 175 L580 172 L560 170 L540 165 L525 155 L515 140 L512 125 Z" fill="#8b5cf6" fillOpacity="0.3" stroke="#8b5cf6" strokeWidth="2"/>
          
          {/* Africa */}
          <path d="M540 200 L560 195 L580 200 L600 210 L615 225 L625 245 L630 265 L630 285 L625 305 L615 325 L600 340 L580 350 L560 355 L545 352 L530 345 L520 330 L515 310 L515 290 L520 270 L525 250 L530 230 L535 215 Z" fill="#06b6d4" fillOpacity="0.3" stroke="#06b6d4" strokeWidth="2"/>
          
          {/* Asia */}
          <path d="M650 80 L720 75 L790 85 L850 95 L900 110 L940 130 L970 150 L990 170 L1000 190 L995 210 L980 225 L960 235 L930 240 L900 235 L870 228 L840 220 L810 210 L780 200 L750 190 L720 185 L690 180 L665 170 L645 155 L635 135 L640 115 L645 95 Z" fill="#f59e0b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="2"/>
          
          {/* Australia */}
          <path d="M880 340 L920 335 L955 345 L980 360 L995 380 L1000 400 L995 420 L980 435 L955 445 L925 448 L895 445 L870 435 L855 420 L850 400 L855 380 L865 365 Z" fill="#10b981" fillOpacity="0.3" stroke="#10b981" strokeWidth="2"/>

          {/* Location Pins - BIGGER AND MORE VISIBLE */}
          <circle cx="300" cy="140" r="8" fill="#059065"/>
          <circle cx="300" cy="140" r="4" fill="white"/>
          
          <circle cx="570" cy="130" r="8" fill="#3b82f6"/>
          <circle cx="570" cy="130" r="4" fill="white"/>

          <circle cx="800" cy="150" r="8" fill="#8b5cf6"/>
          <circle cx="800" cy="150" r="4" fill="white"/>

          <circle cx="580" cy="280" r="8" fill="#06b6d4"/>
          <circle cx="580" cy="280" r="4" fill="white"/>

          <circle cx="940" cy="380" r="8" fill="#10b981"/>
          <circle cx="940" cy="380" r="4" fill="white"/>

          {/* Connecting Lines - MORE VISIBLE */}
          <line x1="300" y1="140" x2="570" y2="130" stroke="#059065" strokeWidth="2" strokeDasharray="10,5" opacity="0.5"/>
          <line x1="570" y1="130" x2="800" y2="150" stroke="#3b82f6" strokeWidth="2" strokeDasharray="10,5" opacity="0.5"/>
          <line x1="800" y1="150" x2="940" y2="380" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="10,5" opacity="0.5"/>
          <line x1="580" y1="280" x2="800" y2="150" stroke="#06b6d4" strokeWidth="2" strokeDasharray="10,5" opacity="0.5"/>
        </svg>
      </div>

      {/* Light Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/70"></div>

      {/* Background decorative stats numbers */}
      <div className="absolute top-10 left-10 text-gray-200 text-9xl font-bold opacity-50 select-none">
        2000+
      </div>
      <div className="absolute top-40 right-20 text-gray-200 text-6xl font-bold opacity-50 select-none">
        250+
      </div>
      <div className="absolute bottom-20 left-1/4 text-gray-200 text-7xl font-bold opacity-50 select-none">
        15+
      </div>
      <div className="absolute bottom-10 right-1/3 text-gray-200 text-5xl font-bold opacity-50 select-none">
        18+
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            We Always Try To Understand Users<br />Expectation
          </h2>
          
          {/* Green animated line */}
          <div className="flex justify-center mb-6">
            <div className="relative w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="absolute h-full w-16 bg-gradient-to-r from-green-300 via-green-400 to-green-300 rounded-full animate-slide-horizontal shadow-lg"></div>
            </div>
          </div>

          <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
           We understand that every business has unique challenges. That’s why we focus on truly understanding your goals and expectations, ensuring that every solution we provide is perfectly aligned with your vision.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center group"
            >
              <div className={`text-5xl md:text-6xl font-bold ${stat.color} mb-2 transform group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-gray-500 text-sm md:text-base font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          <div className="text-center md:text-right">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              Have any question?
            </h3>
            <p className="text-gray-500 text-sm md:text-base">
              Feel Friendly to contact us
            </p>
          </div>
          
        <button className="group relative bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white px-8 py-4 rounded-lg font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden">
  {/* Shimmer effect */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer"></div>

  <a href="mailto:contact@weborbitsolution.com" className="relative z-10">Contact Us</a>
</button>


        </div>
      </div>
    </section>
  );
}
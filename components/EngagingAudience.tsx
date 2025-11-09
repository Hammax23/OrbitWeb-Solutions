import { Button } from '@/components/ui/button';

export default function EngagingAudience() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Decorative shapes - exact same positions */}
      <div className="absolute top-10 right-20 w-4 h-4 rounded-full border-2 border-gray-300"></div>
      <div className="absolute top-8 right-1/4 w-3 h-3" style={{ 
        width: '0', 
        height: '0', 
        borderLeft: '6px solid transparent',
        borderRight: '6px solid transparent',
        borderBottom: '10px solid #34D399'
      }}></div>
      <div className="absolute bottom-20 left-20 w-5 h-5 rounded-full bg-pink-200/40"></div>
      <div className="absolute bottom-32 right-32 w-4 h-4" style={{ 
        width: '0', 
        height: '0', 
        borderLeft: '8px solid transparent',
        borderRight: '8px solid transparent',
        borderBottom: '12px solid #10b981'
      }}></div>
      <div className="absolute top-1/3 right-16 w-6 h-6 border-2 border-green-400/50" style={{ transform: 'rotate(45deg)' }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Illustration */}
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-lg">
              {/* Isometric Laptop Illustration */}
              <div className="relative flex items-center justify-center">
                {/* Server/Database stack */}
                <div className="absolute -left-16 bottom-20 space-y-2">
                  <div className="w-24 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded border-2 border-gray-300 shadow-md transform -skew-y-12"></div>
                  <div className="w-24 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded border-2 border-gray-300 shadow-md transform -skew-y-12"></div>
                  <div className="w-24 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded border-2 border-gray-300 shadow-md transform -skew-y-12"></div>
                </div>

                {/* Main Laptop */}
                <div className="relative z-10">
                  {/* Laptop base */}
                  <div className="relative w-80 h-48 bg-gradient-to-br from-purple-100 to-purple-50 rounded-t-lg shadow-2xl border-4 border-gray-800 overflow-hidden">
                    {/* Screen content - Pink section with profile */}
                    <div className="absolute top-4 left-4 right-4 h-32 bg-gradient-to-br from-pink-500 to-pink-400 rounded-lg shadow-lg">
                      {/* Profile circle */}
                      <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-purple-300"></div>
                      </div>
                      {/* Chart bars */}
                      <div className="absolute bottom-4 right-4 flex gap-1 items-end">
                        <div className="w-3 h-8 bg-white/60 rounded"></div>
                        <div className="w-3 h-12 bg-white/80 rounded"></div>
                        <div className="w-3 h-6 bg-white/60 rounded"></div>
                        <div className="w-3 h-10 bg-white/70 rounded"></div>
                      </div>
                    </div>

                    {/* Keyboard grid */}
                    <div className="absolute bottom-2 left-4 right-4 grid grid-cols-12 gap-0.5">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div key={i} className="w-full h-1.5 bg-gray-800 rounded-sm"></div>
                      ))}
                    </div>
                  </div>

                  {/* Laptop bottom part */}
                  <div className="w-96 h-4 bg-gradient-to-b from-gray-200 to-gray-300 rounded-b-lg shadow-xl border-x-4 border-b-4 border-gray-800 -mt-1"></div>
                </div>

                {/* Floating cyan windows - Left */}
                <div className="absolute -left-8 top-16 w-32 h-24 bg-gradient-to-br from-cyan-400 to-cyan-300 rounded-lg shadow-xl transform -rotate-12 p-3">
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-white/80 rounded w-3/4"></div>
                    <div className="h-1.5 bg-white/60 rounded w-full"></div>
                    <div className="h-1.5 bg-white/60 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Floating cyan windows - Right top */}
                <div className="absolute -right-8 top-12 w-32 h-24 bg-gradient-to-br from-cyan-400 to-cyan-300 rounded-lg shadow-xl transform rotate-6 p-3">
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-white/80 rounded w-3/4"></div>
                    <div className="h-1.5 bg-white/60 rounded w-full"></div>
                    <div className="h-1.5 bg-white/60 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Database connection nodes */}
                <div className="absolute -left-32 bottom-32 flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-cyan-400 shadow-lg"></div>
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-cyan-400 shadow-lg"></div>
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-cyan-400 shadow-lg"></div>
                </div>

                {/* Connecting lines */}
                <svg className="absolute -left-20 bottom-28 w-40 h-20" style={{ zIndex: 0 }}>
                  <line x1="0" y1="40" x2="120" y2="10" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4,4" />
                  <line x1="20" y1="40" x2="130" y2="15" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4,4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="text-left space-y-6 order-1 lg:order-2">
            {/* Shining About Us badge */}
            <div className="inline-block bg-gradient-to-r from-purple-100 via-purple-50 to-purple-100 text-purple-600 px-6 py-2 rounded-full text-sm font-medium mb-2 relative overflow-hidden shadow-lg border border-purple-200">
              <span className="relative z-10">About Us</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-shimmer"></div>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Unlock Your Business Potential with Our Smart Solutions
            </h2>

            {/* Animated green line */}
            <div className="relative w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="absolute h-full w-16 bg-gradient-to-r from-green-300 via-green-400 to-green-300 rounded-full animate-slide-horizontal shadow-lg"></div>
            </div>

            <p className="text-gray-600 text-base leading-relaxed">
              In today’s digital world, attracting and retaining customers is more important than ever. At WebOrbit Solution, we help you grow your business by leveraging cutting-edge web design and innovative technology that speaks directly to your target audience.
            </p>

            <p className="text-gray-600 text-base leading-relaxed">
              Our approach is focused on delivering tailored digital solutions that not only enhance your online presence but also engage users and drive measurable results. From fast, responsive websites to seamless user experiences, we’re here to transform your ideas into digital success.
            </p>

            {/* <div className="pt-4">
              <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-base font-medium rounded-md shadow-lg transition-all duration-300">
                Discover More
              </Button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
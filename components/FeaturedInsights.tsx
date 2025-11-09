'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function FeaturedInsights() {
  const cards = [
    {
      id: 1,
      type: 'Case Study',
      title: 'US Fashion Resale Platform Scales to 100K Monthly Transactions',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 2,
      type: 'Blogs',
      title: 'Custom Web Application Development: Everything You Need to Know',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 3,
      type: 'Case Study',
      title: 'Hospitality AI Platform Reconciles $300M+ in OTA Commissions Automatically',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 4,
      type: 'Blogs',
      title: 'How Cloud Computing Can Transform Small Businesses',
      image: 'https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 5,
      type: 'Blogs',
      title: "Trends of Mobile Design: What's Next for Your Business?",
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 6,
      type: 'Case Study',
      title: "Pakistan Furniture Leader's Shopify Migration Drives 55% Growth",
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 7,
      type: 'Blogs',
      title: 'How Generative AI is Transforming Business Operations',
      image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 8,
      type: 'Case Study',
      title: "US Fintech's AI Financial Modeling Secures $2M+ Funding",
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6 lg:pr-8">
            <p className="text-teal-600 text-xs sm:text-sm font-semibold tracking-wider uppercase">
              FEATURED INSIGHTS
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              <span className="text-gray-900">Stories of our</span>
              <br />
              <span className="text-teal-500">transformations</span>{' '}
              <span className="text-teal-500">across</span>
              <br />
              <span className="text-gray-900">Services and Industries</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 font-light">
              From Concept to Completion
            </p>
            <Button className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Explore More
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                {[cards[0], cards[3], cards[6]].map((card) => (
                  <div
                    key={card.id}
                    className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white transform transition-transform duration-300 group-hover:translate-y-0">
                      <p className="text-[10px] sm:text-xs font-semibold mb-1.5 text-teal-400 uppercase tracking-wide">
                        {card.type}
                      </p>
                      <h3 className="text-xs sm:text-sm font-semibold leading-snug line-clamp-3">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                {[cards[1], cards[4], cards[7]].map((card) => (
                  <div
                    key={card.id}
                    className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                   
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white transform transition-transform duration-300 group-hover:translate-y-0">
                      <p className="text-[10px] sm:text-xs font-semibold mb-1.5 text-teal-400 uppercase tracking-wide">
                        {card.type}
                      </p>
                      <h3 className="text-xs sm:text-sm font-semibold leading-snug line-clamp-3">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

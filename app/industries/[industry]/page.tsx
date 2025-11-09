"use client";

import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import WhatsAppButton from '../../../components/WhatsAppButton';
import Cform from '../../../components/Cform';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Heart, Building2, ShoppingBag, GraduationCap, Home, Truck, Film, Factory, Plane, Radio, ArrowRight, CheckCircle2, Sparkles, TrendingUp, Shield, Zap, Globe } from 'lucide-react';

type IndustryData = {
  title: string;
  description: string;
  icon: React.ElementType;
  features: string[];
  solutions: string[];
  stats: { label: string; value: string }[];
  benefits: string[];
  imageUrl: string;
};

const industriesData: Record<string, IndustryData> = {
  healthcare: {
    title: 'Healthcare',
    description: 'Transform patient care with cutting-edge digital health solutions that streamline operations and enhance patient outcomes.',
    icon: Heart,
    features: [
      'Electronic Health Records (EHR) Systems',
      'Telemedicine & Patient Portals',
      'Medical Billing & Insurance Management',
      'Appointment Scheduling Systems',
      'Healthcare Analytics & Reporting',
      'HIPAA Compliant Solutions'
    ],
    solutions: [
      'Custom healthcare web applications',
      'Patient management systems',
      'Medical practice automation',
      'Healthcare data analytics platforms'
    ],
    stats: [
      { label: 'Projects Delivered', value: '50+' },
      { label: 'Healthcare Clients', value: '30+' },
      { label: 'Patient Data Secured', value: '100K+' }
    ],
    benefits: [
      'Reduce operational costs by up to 40%',
      'Improve patient satisfaction scores',
      'Streamline administrative workflows',
      'Ensure HIPAA compliance'
    ],
    imageUrl: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'finance-banking': {
    title: 'Finance & Banking',
    description: 'Secure, scalable financial technology solutions that drive digital transformation in banking and fintech sectors.',
    icon: Building2,
    features: [
      'Digital Banking Platforms',
      'Payment Gateway Integration',
      'Loan Management Systems',
      'Investment Portfolio Management',
      'Risk Assessment & Compliance',
      'Blockchain & Cryptocurrency Solutions'
    ],
    solutions: [
      'Online banking platforms',
      'Financial analytics dashboards',
      'Payment processing systems',
      'Trading & investment platforms'
    ],
    stats: [
      { label: 'Transactions Processed', value: '$10M+' },
      { label: 'Financial Apps', value: '40+' },
      { label: 'Security Audits', value: '100%' }
    ],
    benefits: [
      'Bank-grade security standards',
      'Real-time transaction processing',
      'Regulatory compliance automation',
      'Scalable cloud infrastructure'
    ],
    imageUrl: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'ecommerce-retail': {
    title: 'E-commerce & Retail',
    description: 'Powerful e-commerce solutions that drive sales, enhance customer experience, and scale your online business.',
    icon: ShoppingBag,
    features: [
      'Custom E-commerce Platforms',
      'Multi-vendor Marketplaces',
      'Inventory Management Systems',
      'Payment & Shipping Integration',
      'Customer Loyalty Programs',
      'AI-powered Product Recommendations'
    ],
    solutions: [
      'B2C & B2B e-commerce platforms',
      'Mobile commerce applications',
      'Retail management systems',
      'Omnichannel retail solutions'
    ],
    stats: [
      { label: 'Online Stores', value: '100+' },
      { label: 'Products Managed', value: '500K+' },
      { label: 'Orders Processed', value: '1M+' }
    ],
    benefits: [
      'Increase conversion rates by 35%',
      'Reduce cart abandonment',
      'Optimize inventory management',
      'Personalized shopping experiences'
    ],
    imageUrl: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'education-elearning': {
    title: 'Education & E-learning',
    description: 'Innovative educational technology solutions that make learning accessible, engaging, and effective for all.',
    icon: GraduationCap,
    features: [
      'Learning Management Systems (LMS)',
      'Virtual Classroom Platforms',
      'Student Information Systems',
      'Course Creation & Management',
      'Assessment & Grading Tools',
      'Educational Content Delivery'
    ],
    solutions: [
      'Custom LMS platforms',
      'Online course marketplaces',
      'School management systems',
      'Interactive learning applications'
    ],
    stats: [
      { label: 'Students Reached', value: '50K+' },
      { label: 'Educational Platforms', value: '35+' },
      { label: 'Courses Hosted', value: '1,000+' }
    ],
    benefits: [
      'Enhance student engagement',
      'Track learning outcomes',
      'Automate administrative tasks',
      'Support remote learning'
    ],
    imageUrl: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'real-estate': {
    title: 'Real Estate',
    description: 'Comprehensive property technology solutions that simplify real estate transactions and property management.',
    icon: Home,
    features: [
      'Property Listing Platforms',
      'Virtual Property Tours',
      'CRM for Real Estate',
      'Property Management Systems',
      'Tenant & Lease Management',
      'Real Estate Analytics'
    ],
    solutions: [
      'Real estate marketplaces',
      'Property management portals',
      'Real estate CRM systems',
      'Investment property platforms'
    ],
    stats: [
      { label: 'Properties Listed', value: '10K+' },
      { label: 'Real Estate Clients', value: '25+' },
      { label: 'Transactions Facilitated', value: '5K+' }
    ],
    benefits: [
      'Faster property listings',
      'Streamlined tenant management',
      'Data-driven market insights',
      'Automated lease processing'
    ],
    imageUrl: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'logistics-transportation': {
    title: 'Logistics & Transportation',
    description: 'Smart logistics solutions that optimize supply chains, reduce costs, and improve delivery efficiency.',
    icon: Truck,
    features: [
      'Fleet Management Systems',
      'Route Optimization',
      'Warehouse Management',
      'Real-time Tracking & GPS',
      'Supply Chain Management',
      'Delivery Management Platforms'
    ],
    solutions: [
      'Transportation management systems',
      'Last-mile delivery solutions',
      'Freight management platforms',
      'Supply chain analytics'
    ],
    stats: [
      { label: 'Deliveries Tracked', value: '100K+' },
      { label: 'Fleet Management', value: '20+' },
      { label: 'Routes Optimized', value: '50K+' }
    ],
    benefits: [
      'Reduce fuel costs by 25%',
      'Optimize delivery routes',
      'Real-time fleet visibility',
      'Improve delivery times'
    ],
    imageUrl: 'https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'entertainment-media': {
    title: 'Entertainment & Media',
    description: 'Engaging digital entertainment platforms that captivate audiences and deliver exceptional content experiences.',
    icon: Film,
    features: [
      'Video Streaming Platforms',
      'Content Management Systems',
      'Social Media Applications',
      'Live Streaming Solutions',
      'Media Asset Management',
      'Subscription Management'
    ],
    solutions: [
      'OTT streaming platforms',
      'Social networking applications',
      'Content creator platforms',
      'Digital publishing systems'
    ],
    stats: [
      { label: 'Streaming Hours', value: '1M+' },
      { label: 'Media Platforms', value: '30+' },
      { label: 'Active Users', value: '500K+' }
    ],
    benefits: [
      'Seamless content delivery',
      'Monetization opportunities',
      'Audience analytics',
      'Multi-device support'
    ],
    imageUrl: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  manufacturing: {
    title: 'Manufacturing',
    description: 'Industry 4.0 solutions that modernize manufacturing operations and drive operational excellence.',
    icon: Factory,
    features: [
      'Production Management Systems',
      'Quality Control & Assurance',
      'Equipment Maintenance Tracking',
      'Inventory & Supply Management',
      'Manufacturing Analytics',
      'IoT Integration'
    ],
    solutions: [
      'MES (Manufacturing Execution Systems)',
      'Production planning software',
      'Quality management systems',
      'Smart factory solutions'
    ],
    stats: [
      { label: 'Production Lines', value: '40+' },
      { label: 'Manufacturing Clients', value: '20+' },
      { label: 'Efficiency Improvement', value: '35%' }
    ],
    benefits: [
      'Optimize production efficiency',
      'Reduce downtime',
      'Quality assurance automation',
      'Predictive maintenance'
    ],
    imageUrl: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  'hospitality-travel': {
    title: 'Hospitality & Travel',
    description: 'Comprehensive hospitality solutions that enhance guest experiences and streamline hotel operations.',
    icon: Plane,
    features: [
      'Hotel Booking Systems',
      'Property Management Systems',
      'Travel Planning Applications',
      'Guest Experience Platforms',
      'Restaurant Management',
      'Tour & Activity Booking'
    ],
    solutions: [
      'Hotel management systems',
      'Travel booking platforms',
      'Restaurant ordering systems',
      'Guest engagement applications'
    ],
    stats: [
      { label: 'Bookings Processed', value: '75K+' },
      { label: 'Hotels & Resorts', value: '30+' },
      { label: 'Guest Satisfaction', value: '95%' }
    ],
    benefits: [
      'Increase direct bookings',
      'Enhance guest satisfaction',
      'Streamline operations',
      'Revenue optimization'
    ],
    imageUrl: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  telecommunications: {
    title: 'Telecommunications',
    description: 'Next-generation telecom solutions that enable seamless connectivity and communication services.',
    icon: Radio,
    features: [
      'Billing & Subscription Management',
      'Network Management Systems',
      'Customer Portal Solutions',
      'Service Provisioning Automation',
      'Telecom Analytics',
      'VoIP & Communication Platforms'
    ],
    solutions: [
      'Telecom billing systems',
      'Customer management portals',
      'Network monitoring tools',
      'Communication platforms'
    ],
    stats: [
      { label: 'Subscribers Managed', value: '200K+' },
      { label: 'Telecom Providers', value: '15+' },
      { label: 'Uptime Guarantee', value: '99.9%' }
    ],
    benefits: [
      'Automated billing processes',
      'Network reliability',
      'Customer self-service',
      'Real-time analytics'
    ],
    imageUrl: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
};

function App() {
  const params = useParams();
  // useParams can return string | string[] | undefined for a param; normalize to string
  const industryParam = params?.industry;
  const industry = Array.isArray(industryParam) ? industryParam[0] : industryParam ?? '';
  const industryData = industriesData[industry];

  if (!industryData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 to-blue-50">
          <div className="text-center">
          <h1 className="text-5xl font-bold mb-4 text-gray-800">Industry Not Found</h1>
          <p className="text-xl text-gray-600">The industry you&apos;re looking for doesn&apos;t exist.</p>
        </div>
      </div>
    );
  }

  const Icon = industryData.icon;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
          <div className="absolute -bottom-32 left-1/2 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24 relative">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-1 space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="inline-flex p-3 lg:p-4 rounded-2xl lg:rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-2xl transform hover:scale-110 transition-transform duration-300">
                <Icon className="w-10 h-10 lg:w-14 lg:h-14 text-white" strokeWidth={2} />
              </div>

              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center gap-2 lg:gap-3 justify-center lg:justify-start">
                  <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-cyan-600" />
                  <span className="text-xs lg:text-sm font-semibold tracking-wider uppercase text-gray-600">Industry Solutions</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-tight text-gray-900">
                  {industryData.title}
                </h1>
                <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {industryData.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-4 lg:pt-6 justify-center lg:justify-start">
                <a
                  href="mailto:contact@weborbitsolution.com?subject=Get%20Started%20with%20WebOrbit%20Solutions"
                  className="group px-6 lg:px-8 py-3 lg:py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
                {industryData.stats.map((stat, index) => (
                  <div
                    key={index}
                    className="group relative bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl p-6 lg:p-8 text-center hover:bg-white hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300"></div>
                    <TrendingUp className="w-6 h-6 lg:w-8 lg:h-8 text-cyan-600 mx-auto mb-2 lg:mb-3" />
                    <div className="text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">
                      {stat.value}
                    </div>
                    <div className="text-xs lg:text-sm text-gray-600 mt-1 lg:mt-2 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 lg:h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

  <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 mb-4 lg:mb-6">
              <Zap className="w-4 h-4 lg:w-5 lg:h-5 text-cyan-600" />
              <span className="text-xs lg:text-sm font-semibold text-cyan-700">Our Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 lg:mb-6 text-gray-900">Powerful Features</h2>
            <p className="text-base lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions tailored for {industryData.title.toLowerCase()} industry excellence
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
            {industryData.features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white border-2 border-gray-100 rounded-2xl p-6 lg:p-8 hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 group-hover:from-cyan-100 group-hover:to-blue-100 mb-4 lg:mb-6 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8 text-cyan-600" />
                </div>
                <h3 className="text-lg lg:text-xl font-bold mb-2 lg:mb-3 text-gray-900 group-hover:text-cyan-700 transition-colors">{feature}</h3>
                <div className="h-1 lg:h-1.5 w-12 lg:w-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-cyan-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-cyan-100 mb-4 lg:mb-6">
                  <Shield className="w-4 h-4 lg:w-5 lg:h-5 text-cyan-600" />
                  <span className="text-xs lg:text-sm font-semibold text-cyan-700">Custom Solutions</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 lg:mb-6 text-gray-900">Tailored For Your Success</h2>
                <p className="text-base lg:text-xl text-gray-600 leading-relaxed">
                  We deliver bespoke software solutions that address your unique business challenges
                  and drive measurable, impactful results.
                </p>
              </div>

              <ul className="space-y-3 lg:space-y-5">
                {industryData.solutions.map((solution, index) => (
                  <li key={index} className="flex items-start gap-3 lg:gap-4 group">
                    <div className="mt-1 w-7 h-7 lg:w-8 lg:h-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="w-4 h-4 lg:w-5 lg:h-5 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-base lg:text-lg text-gray-700 group-hover:text-gray-900 transition-colors font-medium">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 rounded-3xl blur-3xl"></div>

              <div className="relative bg-white border-2 border-gray-200 rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative aspect-video w-full">
                  <Image
                    src={industryData.imageUrl}
                    alt={industryData.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 lg:p-10 space-y-6 lg:space-y-8">
                  <div className="flex items-center gap-3 lg:gap-5">
                    <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-xl flex-shrink-0">
                      <Icon className="w-7 h-7 lg:w-10 lg:h-10 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">Why Choose Us?</h3>
                      <p className="text-sm lg:text-base text-gray-600 font-medium">Industry expertise that delivers</p>
                    </div>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

                  <div className="space-y-3 lg:space-y-4">
                    <h4 className="text-base lg:text-lg font-bold text-gray-900 mb-3 lg:mb-4">Key Benefits:</h4>
                    {industryData.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3 group">
                        <div className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:scale-150 transition-transform duration-300 flex-shrink-0"></div>
                        <span className="text-sm lg:text-base text-gray-700 group-hover:text-gray-900 transition-colors font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>

            <div className="relative px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
              <div className="text-center space-y-6 lg:space-y-8 text-white">
                <div className="inline-flex p-3 lg:p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Sparkles className="w-8 h-8 lg:w-10 lg:h-10" />
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  Ready to Transform Your Business?
                </h2>

                <p className="text-lg sm:text-xl lg:text-2xl opacity-95 max-w-3xl mx-auto font-medium">
                  Let&apos;s discuss how we can help you achieve your digital transformation goals and take your business to the next level.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 lg:gap-5 pt-4 lg:pt-6">
                  <a
                    href="mailto:contact@weborbitsolution.com?subject=Schedule%20a%20Consultation%20with%20WebOrbit%20Solutions"
                    className="group px-8 lg:px-10 py-4 lg:py-5 bg-white text-cyan-600 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
                  >
                    Schedule a Consultation
                    <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

                <div className="pt-6 lg:pt-8 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 lg:gap-12 text-xs sm:text-sm opacity-90">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 lg:w-5 lg:h-5" />
                    <span>Free Consultation</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 lg:w-5 lg:h-5" />
                    <span>No Obligation</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 lg:w-5 lg:h-5" />
                    <span>Expert Advice</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WhatsAppButton />
      <Cform />
      <Footer />
    </div>
  );
}

export default App;

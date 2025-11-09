'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown, Menu, X, 
  Code2, Smartphone, Cloud, Brain, Settings, Palette, ShoppingCart, Boxes, Users, Wrench,
  Heart, Landmark, Store, GraduationCap, Home, Truck, Film, Factory, Plane, Radio
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const services = [
  { name: 'Web Development', icon: Code2, href: '/services/web-development' },
  { name: 'Mobile App Development', icon: Smartphone, href: '/services/mobile-development' },
  { name: 'Cloud Solutions', icon: Cloud, href: '/services/cloud-solutions' },
  { name: 'AI/ML Solutions', icon: Brain, href: '/services/ai-ml' },
  { name: 'DevOps & CI/CD', icon: Settings, href: '/services/devops' },
  { name: 'UI/UX Design', icon: Palette, href: '/services/ui-ux-design' },
  { name: 'E-commerce Solutions', icon: ShoppingCart, href: '/services/ecommerce' },
  { name: 'Custom Software Development', icon: Boxes, href: '/services/custom-software' },
  { name: 'IT Consulting', icon: Users, href: '/services/consulting' },
  { name: 'Maintenance & Support', icon: Wrench, href: '/services/maintenance' },
];

const industries = [
  { name: 'Healthcare', icon: Heart, href: '/industries/healthcare' },
  { name: 'Finance & Banking', icon: Landmark, href: '/industries/finance-banking' },
  { name: 'E-commerce & Retail', icon: Store, href: '/industries/ecommerce-retail' },
  { name: 'Education & E-learning', icon: GraduationCap, href: '/industries/education-elearning' },
  { name: 'Real Estate', icon: Home, href: '/industries/real-estate' },
  { name: 'Logistics & Transportation', icon: Truck, href: '/industries/logistics-transportation' },
  { name: 'Entertainment & Media', icon: Film, href: '/industries/entertainment-media' },
  { name: 'Manufacturing', icon: Factory, href: '/industries/manufacturing' },
  { name: 'Hospitality & Travel', icon: Plane, href: '/industries/hospitality-travel' },
  { name: 'Telecommunications', icon: Radio, href: '/industries/telecommunications' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false);
  
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const industriesDropdownRef = useRef<HTMLDivElement>(null);
  const servicesTimeoutRef = useRef<NodeJS.Timeout>();
  const industriesTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
      if (industriesDropdownRef.current && !industriesDropdownRef.current.contains(event.target as Node)) {
        setIsIndustriesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleServicesMouseEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    servicesTimeoutRef.current = setTimeout(() => setIsServicesOpen(true), 100);
  };

  const handleServicesMouseLeave = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    servicesTimeoutRef.current = setTimeout(() => setIsServicesOpen(false), 200);
  };

  const handleIndustriesMouseEnter = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    industriesTimeoutRef.current = setTimeout(() => setIsIndustriesOpen(true), 100);
  };

  const handleIndustriesMouseLeave = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    industriesTimeoutRef.current = setTimeout(() => setIsIndustriesOpen(false), 200);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2">
            {/* logo image */}
            <Image
              src="/logo1.png"
              alt="NexonSol Logo"
              width={70}
              height={40}
              className="rounded-md"
              priority
            />
            {/* brand name text */}
            <span className="relative inline-block">
              <span className="text-xl sm:text-2xl font-bold relative z-10"
                style={{
                  background: 'linear-gradient(135deg, #1f4060 0%, #4a7090 25%, #8ab4d0 50%, #4a7090 75%, #1f4060 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '200% auto',
                }}
              >
                WebOrbit Solutions
              </span>
              <span className="absolute inset-0 overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-60 -translate-x-full animate-shimmer"
                  style={{
                    width: '50%',
                    transform: 'skewX(-20deg)',
                  }}
                ></span>
              </span>
              <span className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, white, transparent)',
                  maskImage: 'linear-gradient(to bottom, white, transparent)',
                }}
              ></span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            {/* WHAT WE DO Dropdown */}
            <div 
              ref={servicesDropdownRef}
              className="relative"
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
            >
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                WHAT WE DO
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {isServicesOpen && (
                <div className="absolute left-0 mt-2 w-[280px] bg-white/95 backdrop-blur-md border border-gray-200 rounded-xl shadow-xl overflow-hidden">
                  <div className="py-2">
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link key={service.name} href={service.href}>
                          <div className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-emerald-50 transition-all duration-150 group">
                            <Icon className="w-5 h-5 group-hover:text-emerald-600 transition-colors" />
                            <span className="text-[15px] font-medium">{service.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* INDUSTRIES Dropdown */}
            <div 
              ref={industriesDropdownRef}
              className="relative"
              onMouseEnter={handleIndustriesMouseEnter}
              onMouseLeave={handleIndustriesMouseLeave}
            >
              <button
                onClick={() => setIsIndustriesOpen(!isIndustriesOpen)}
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors font-medium"
              >
                INDUSTRIES
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${isIndustriesOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              {isIndustriesOpen && (
                <div className="absolute left-0 mt-2 w-[280px] bg-white/95 backdrop-blur-md border border-gray-200 rounded-xl shadow-xl overflow-hidden">
                  <div className="py-2">
                    {industries.map((industry) => {
                      const Icon = industry.icon;
                      return (
                        <Link key={industry.name} href={industry.href}>
                          <div className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-emerald-50 transition-all duration-150 group">
                            <Icon className="w-5 h-5 group-hover:text-emerald-600 transition-colors" />
                            <span className="text-[15px] font-medium">{industry.name}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <NavLink href="/about" label="ABOUT" showChevron={false} />

            {/* <NavLink href="/contact-us" label="CONTACT US" /> */}
          </div>

          {/* Business Button */}
          <div className="hidden lg:flex items-center">
            <Button
              onClick={() => window.location.href = "mailto:contact@weborbitsolution.com?subject=Let's Talk Business"}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Let&apos;s Talk Business
            </Button>
          </div>

          {/* Mobile Nav Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {/* Mobile WHAT WE DO Dropdown */}
            <div>
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-gray-900 font-medium"
              >
                WHAT WE DO
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isMobileServicesOpen && (
                <div className="pl-4 mt-2 space-y-1">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link key={service.name} href={service.href}>
                        <div className="flex items-center gap-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{service.name}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile INDUSTRIES Dropdown */}
            <div>
              <button
                onClick={() => setIsMobileIndustriesOpen(!isMobileIndustriesOpen)}
                className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-gray-900 font-medium"
              >
                INDUSTRIES
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileIndustriesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isMobileIndustriesOpen && (
                <div className="pl-4 mt-2 space-y-1">
                  {industries.map((industry) => {
                    const Icon = industry.icon;
                    return (
                      <Link key={industry.name} href={industry.href}>
                        <div className="flex items-center gap-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                          <Icon className="w-4 h-4" />
                          <span className="text-sm">{industry.name}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <MobileNavLink href="/about" label="ABOUT" />
            {/* <MobileNavLink href="/contact-us" label="CONTACT US" /> */}
            <div className="pt-4">
              <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-6 text-base font-semibold rounded-lg shadow-lg">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({
  href,
  label,
  showChevron = true,
}: {
  href: string;
  label: string;
  showChevron?: boolean;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors font-medium"
    >
      {label}
      {showChevron && <ChevronDown className="w-4 h-4" />}
    </Link>
  );
}

function MobileNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block py-2 text-gray-700 hover:text-gray-900 font-medium"
    >
      {label}
    </Link>
  );
}

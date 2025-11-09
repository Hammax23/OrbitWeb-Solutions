import { getServiceBySlug, getAllServices } from '@/lib/services-data';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Check,
  Zap,
  Code2,
  Smartphone,
  Cloud,
  ShieldCheck,
  Cpu,
  Workflow,
  UserRound,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import FeaturedInsights from '@/components/FeaturedInsights';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Cform from '@/components/Cform';

type Props = {
  params: {
    service: string;
  };
};

export default function ServicePage({ params }: Props) {
  const service = getServiceBySlug(params.service);

  const mailtoLink = `mailto:contact@weborbitsolution.com?subject=${encodeURIComponent(
    `Start Project: ${service?.title ?? ''}`
  )}&body=${encodeURIComponent('Hi,\n\nI am interested in starting a project. Please get in touch with me.')}`;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Service Not Found</h1>
          <p className="text-slate-600 mb-8">
            The service you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
   
    <div className="bg-white overflow-x-hidden">
      <Navbar />
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-16 md:pt-20 pb-24 md:pb-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 md:w-96 md:h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200 mb-6 md:mb-8 transition"
          >
           
           
          </Link>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-3 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 w-fit">
                <div className="text-blue-300">
                  <Code2 className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-blue-200 text-sm font-medium">
                  {service.title}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {service.title}
              </h1>
              <p className="text-lg md:text-xl text-blue-100">{service.tagline}</p>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                {service.overview}
              </p>

              <div className="flex flex-wrap gap-4 pt-4 md:pt-8">
                <a href={mailtoLink} className="inline-block">
                  <Button size="lg" className="bg-blue-500 hover:bg-blue-600" aria-label={`Email to start project: ${service.title}`}>
                    Start Your Project <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
                {/* Learn More button removed as requested */}
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-400/20 rounded-3xl p-12 backdrop-blur-sm flex items-center justify-center h-96">
                <div className="text-7xl text-blue-300/30">
                  <Zap className="w-32 h-32" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-white">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Key Features
            </h2>
            <p className="text-base md:text-lg text-slate-600">
              Everything you need for success
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
            {/* Large Background Circles - Hidden on mobile */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block" style={{ zIndex: 0 }}>
              {/* Left Cyan Circle */}
              <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 border-dashed border-cyan-300/40"></div>
              
              {/* Right Cyan Circle */}
              <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-2 border-dashed border-cyan-300/40"></div>
              
              {/* Middle Gray Circles */}
              <div className="absolute left-[15%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border-2 border-dashed border-slate-300/40"></div>
              <div className="absolute left-[35%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border-2 border-dashed border-slate-300/40"></div>
              <div className="absolute left-[55%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border-2 border-dashed border-slate-300/40"></div>
            </div>

            {[
              {
                icon: <Sparkles className="w-8 h-8 md:w-9 md:h-9" />,
                title: 'End-to-End',
                subtitle: 'Expertise',
                desc: 'We provide comprehensive web development services covering strategy, design, development, and ongoing support. Our team ensures a seamless process and high-quality, scalable web solutions.',
                isCyan: true,
              },
              {
                icon: <Cpu className="w-8 h-8 md:w-9 md:h-9" />,
                title: 'Cutting-Edge',
                subtitle: 'Technologies',
                desc: 'We use the latest technologies like React, Angular, Node.js, and Laravel to deliver high-performance, future-ready websites. Our developers stay ahead of industry trends for optimal results.',
                isCyan: false,
              },
              {
                icon: <Workflow className="w-8 h-8 md:w-9 md:h-9" />,
                title: 'Scalability',
                subtitle: '& Flexibility',
                desc: 'Our web solutions are designed to grow with your business, allowing for easy adjustments and scalability. We ensure long-term value by building flexible and adaptable websites.',
                isCyan: false,
              },
              {
                icon: <UserRound className="w-8 h-8 md:w-9 md:h-9" />,
                title: 'User-Centered',
                subtitle: 'Design',
                desc: 'We focus on creating intuitive and visually appealing designs that enhance user engagement. Our responsive designs ensure a seamless experience across all devices and platforms.',
                isCyan: false,
              },
              {
                icon: <ShieldCheck className="w-8 h-8 md:w-9 md:h-9" />,
                title: 'Security and',
                subtitle: 'Compliance',
                desc: 'We prioritize website security by implementing robust protocols and conducting regular audits. Your website will always comply with the latest security standards and regulations.',
                isCyan: true,
              },
            ].map((f, i) => (
              <div key={i} className="relative z-10 w-full lg:min-w-[260px]">
                <div className="group relative rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 hover:border-slate-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-6 md:p-7 h-full">
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`shrink-0 grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-xl shadow-sm border transition-all ${
                        f.isCyan
                          ? 'bg-gradient-to-br from-cyan-50 to-white border-cyan-200/50 text-cyan-600'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {f.icon}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-lg md:text-xl font-semibold leading-tight text-slate-900">
                        {f.title}
                      </h3>
                      <p className="text-lg md:text-xl font-semibold leading-tight text-slate-900">
                        {f.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm md:text-[15px] leading-relaxed text-slate-600">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Web Development Process Section - Professional Design */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-24">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-cyan-50 border border-cyan-200 rounded-full mb-6">
              <span className="text-cyan-600 text-sm font-semibold uppercase tracking-wide">Our Process</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 md:mb-6">
              Our Development Process
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              A streamlined approach to deliver exceptional web solutions from concept to launch
            </p>
          </div>

          {/* Process Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {(() => {
              // prefer service-specific developmentProcess when available
              const defaultGradients = [
                'from-cyan-500 to-blue-500',
                'from-blue-500 to-indigo-500',
                'from-indigo-500 to-purple-500',
                'from-purple-500 to-pink-500',
                'from-pink-500 to-rose-500',
                'from-rose-500 to-cyan-500',
              ];

              const processSteps = service.developmentProcess && service.developmentProcess.length > 0
                ? service.developmentProcess.map((s) => ({
                    number: String(s.step ?? ''),
                    title: s.title,
                    desc: s.description,
                  }))
                : [
                    { number: '1', title: 'Discovery & Planning', desc: 'We begin by understanding your business, goals, and target audience. Through collaborative discussions, we define project requirements, timelines, and resources to create a roadmap for success.' },
                    { number: '2', title: 'Design & Prototyping', desc: 'Our design team creates wireframes and prototypes that reflect the user journey and interface flow. We focus on ensuring intuitive navigation and visually appealing design to engage users from the first interaction.' },
                    { number: '3', title: 'Development & Coding', desc: 'Once designs are approved, we start building the website using the latest technologies and frameworks like React, Node.js, and Laravel. We ensure the website is responsive, secure, and high-performance.' },
                    { number: '4', title: 'Testing & Quality Assurance', desc: 'Our team rigorously tests the website across multiple devices and browsers to ensure optimal functionality. We address bugs, fix issues, and ensure the site meets the highest quality standards.' },
                    { number: '5', title: 'Launch & Deployment', desc: 'After final approvals, we deploy the website to the live environment. Our team ensures smooth migration and scaling for minimal downtime and a successful launch.' },
                    { number: '6', title: 'Post-Launch Support & Maintenance', desc: 'After launch, we offer ongoing maintenance and support services to keep your website updated, secure, and running efficiently. We regularly monitor performance and provide enhancements as needed.' },
                  ];

              return processSteps.map((step, i) => {
                const gradient = defaultGradients[i % defaultGradients.length];
                return (
                  <div key={i} className="group relative">
                    {/* Connector Line (hidden on mobile, shown on desktop between items) */}
                    {i < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-12 left-full w-12 h-0.5 bg-gradient-to-r from-slate-300 to-transparent -translate-x-6 z-0"></div>
                    )}

                    <div className="relative flex flex-col items-center text-center">
                      {/* Number Badge with Gradient */}
                      <div className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-300 z-10`}>
                        <span className="text-3xl md:text-4xl font-bold text-white">{step.number}</span>
                        
                        {/* Pulse Effect */}
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 animate-ping`}></div>
                      </div>

                      {/* Content Card */}
                      <div className="relative w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
                        {/* Gradient Border Effect on Hover */}
                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10">
                          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4">
                            {step.title}
                          </h3>
                          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>

                        {/* Corner Accent */}
                        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${gradient} opacity-5 rounded-bl-full`}></div>
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 md:mt-20 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                  Ready to Start Your Project?
                </h3>
                <p className="text-slate-600">
                  Let&apos;s bring your vision to life with our proven process
                </p>
              </div>
              <a href={mailtoLink} className="inline-block">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg" aria-label={`Email to start project: ${service.title}`}>
                  Get Started <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FeaturedInsights />
      </div>

      {/* Contact Form */}
      <Cform />

      {/* WhatsApp floating button and site footer */}
      <WhatsAppButton />

      <Footer />

    </div>
  );
}

export async function generateStaticParams() {
  return getAllServices().map((service) => ({
    service: service.slug,
  }));
}

'use client';

import { useState } from "react";
import {
  Code2,
  Smartphone,
  Cloud,
  Network,
  Settings,
  Palette,
  ShoppingCart,
  Boxes,
  Users,
  Wrench,
  Award,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Globe,
  Zap,
  Shield,
  Loader2, // ⟵ added for the spinner
} from "lucide-react";

function ContactFormComponent() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+1",
    phone: "",
    companyName: "",
    companyDomain: "",
    services: [] as string[],
    projectDetails: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    { name: "Web Development", icon: Code2 },
    { name: "Mobile App Development", icon: Smartphone },
    { name: "Cloud Solutions", icon: Cloud },
    { name: "AI/ML Solutions", icon: Network },
    { name: "DevOps & CI/CD", icon: Settings },
    { name: "UI/UX Design", icon: Palette },
    { name: "E-commerce Solutions", icon: ShoppingCart },
    { name: "Custom Software Development", icon: Boxes },
    { name: "IT Consulting", icon: Users },
    { name: "Maintenance & Support", icon: Wrench },
  ];

  // Only allow USA phone numbers
  const countryCodes = [
    { code: "+1", country: "USA" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    try {
      // First validate the form data
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        setError('Please fill in all required fields');
        setIsSubmitting(false); // ⟵ ensure button returns to normal on validation error
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address');
        setIsSubmitting(false); // ⟵ ensure button returns to normal on validation error
        return;
      }

      console.log('Sending form data:', formData);
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log('Server response:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        countryCode: "+92", // (left as-is per your code)
        phone: "",
        companyName: "",
        companyDomain: "",
        services: [],
        projectDetails: "",
      });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      // Prefer server-provided message when available
      let message = 'Failed to send message. Please try again later.';
      if (err instanceof Error && err.message) message = err.message;
      try {
        // Sometimes the thrown value is a Response or contains JSON
        if (err && typeof (err as any).json === 'function') {
          const parsed = await (err as any).json();
          if (parsed?.error) message = parsed.error;
        }
      } catch (parseErr) {
        // ignore
      }

      setError(message);
      console.error('Error while submitting form:', err);
    } finally {
      setIsSubmitting(false); // ⟵ returns button text to "Send Message"
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleServiceToggle = (serviceName: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceName)
        ? prev.services.filter((s) => s !== serviceName)
        : [...prev.services, serviceName],
    }));
  };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50/50 to-emerald-50/30 rounded-3xl p-8 sm:p-10 lg:p-12 border border-blue-100/50 shadow-xl backdrop-blur-sm">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full mb-5">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-semibold">Let&apos;s Connect</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          Ready To Get Started
        </h2>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Tell us about your project and let&apos;s build something amazing together. Our team will respond within 2 hours.
        </p>
      </div>

      {submitted && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <p className="text-emerald-700 font-semibold">Message Sent! We&apos;ll get back to you within 2 hours.</p>
        </div>
      )}
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-semibold">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="text-sm font-semibold mb-3 block text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={handleChange}
              placeholder="John"
              className="w-full h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="text-sm font-semibold mb-3 block text-gray-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Doe"
              className="w-full h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-semibold mb-3 block text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john.doe@company.com"
            className="w-full h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
          />
        </div>

        <div>
          <label className="text-sm font-semibold mb-3 block text-gray-700">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-3 items-center">
            {/* Fixed country code for USA */}
            <input type="hidden" name="countryCode" value="+1" />
            <div className="inline-flex items-center justify-center w-32 h-12 px-3 bg-white/80 border border-gray-200 rounded-lg text-gray-900">
              +1
            </div>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 555-5555"
              className="flex-1 h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="companyName" className="text-sm font-semibold mb-3 block text-gray-700">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              required
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Your Company"
              className="w-full h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
            />
          </div>

          <div>
            <label htmlFor="companyDomain" className="text-sm font-semibold mb-3 block text-gray-700">
              Company Website
            </label>
            <input
              id="companyDomain"
              name="companyDomain"
              type="url"
              value={formData.companyDomain}
              onChange={handleChange}
              placeholder="https://yourcompany.com"
              className="w-full h-12 px-4 bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold mb-4 block text-gray-700">
            Services <span className="text-red-500">*</span>
          </label>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <div key={service.name} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
                  <input
                    id={service.name}
                    type="checkbox"
                    checked={formData.services.includes(service.name)}
                    onChange={() => handleServiceToggle(service.name)}
                    className="w-5 h-5 accent-emerald-600 cursor-pointer"
                  />
                  <label
                    htmlFor={service.name}
                    className="text-sm font-medium cursor-pointer text-gray-700"
                  >
                    {service.name}
                  </label>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="projectDetails" className="text-sm font-semibold mb-3 block text-gray-700">
            Project Details <span className="text-red-500">*</span>
          </label>
          <textarea
            id="projectDetails"
            name="projectDetails"
            required
            value={formData.projectDetails}
            onChange={handleChange}
            placeholder="Describe your project, goals, and requirements..."
            className="w-full min-h-[120px] px-4 py-3 resize-none bg-white/80 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 text-gray-900 placeholder:text-gray-400 rounded-lg transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className={`w-full h-12 text-base font-semibold rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group
            ${isSubmitting
              ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white cursor-not-allowed opacity-90'
              : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white hover:shadow-xl'
            }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

interface HighlightCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  stats?: string;
  gradient?: boolean;
}

function HighlightCard({ icon, title, description, stats, gradient }: HighlightCardProps) {
  return (
    <div className={`rounded-2xl p-8 border backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
      gradient
        ? 'border-emerald-200/50 bg-gradient-to-br from-emerald-50/80 to-blue-50/50 shadow-lg'
        : 'border-blue-100/50 bg-gradient-to-br from-white/80 to-blue-50/30 shadow-md'
    }`}>
      <div className="flex items-start gap-5 mb-6">
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 border ${
          gradient
            ? 'bg-gradient-to-br from-emerald-100 to-blue-100 border-emerald-200 text-emerald-600'
            : 'bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-200 text-blue-600'
        }`}>
          <div className="w-8 h-8">{icon}</div>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">
        {title}
      </h3>
      <p className="text-base text-gray-600 leading-relaxed mb-5">
        {description}
      </p>
      {stats && (
        <span className="inline-block bg-gradient-to-r from-emerald-500 to-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
          {stats}
        </span>
      )}
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-center p-6 rounded-xl bg-gradient-to-br from-white/50 to-blue-50/50 border border-blue-100/50 backdrop-blur-sm">
      <div className="flex justify-center mb-3 text-emerald-600">
        {icon}
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
        {value}
      </div>
      <p className="text-sm text-gray-600 font-medium">
        {label}
      </p>
    </div>
  );
}

function CompanyHighlights() {
  const benefits = [
    { icon: <Globe className="w-5 h-5" />, text: "Global Reach, Local Expertise" },
    { icon: <Zap className="w-5 h-5" />, text: "Agile Development Methodology" },
    { icon: <Shield className="w-5 h-5" />, text: "Enterprise-Grade Security" },
    { icon: <Users className="w-5 h-5" />, text: "24/7 Dedicated Support" },
  ];

  return (
    <div className="space-y-12">
      <div>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-blue-50 text-emerald-600 px-5 py-3 rounded-full border border-emerald-200/50 mb-6 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-semibold">Trusted by 50+ Companies Worldwide</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Transform Your Business with <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">World-Class</span> IT Solutions
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
          Partner with a trusted technology leader that delivers innovation, quality, and results. We combine cutting-edge expertise with proven methodologies to accelerate your digital transformation journey.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <HighlightCard
          icon={<Award className="w-full h-full" />}
          title="Industry Recognition"
          description="Our solutions are consistently recognized by top technology forums and industry leaders. From startups to global enterprises, our dedication to quality and innovation has earned us accolades across the tech world."
          stats="5+ Industry Awards"
          gradient={true}
        />

        <HighlightCard
          icon={<TrendingUp className="w-full h-full" />}
          title="Proven Track Record"
          description="Delivering measurable business outcomes with cutting-edge technology. Our clients experience average productivity gains of 40% within the first year of implementation."
          stats="1000+ Projects Delivered"
        />
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Users className="w-6 h-6" />} value="200+" label="Happy Clients" />
        <StatCard icon={<TrendingUp className="w-6 h-6" />} value="1000+" label="Projects" />
        <StatCard icon={<Award className="w-6 h-6" />} value="5+" label="Awards" />
        <StatCard icon={<Zap className="w-6 h-6" />} value="15+" label="Years Experience" />
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-emerald-50/80 to-blue-50/50 p-8 sm:p-10 border border-emerald-200/50 shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Partner With Us</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-white/50 backdrop-blur-sm border border-white/80 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-100 to-blue-100 flex items-center justify-center flex-shrink-0 text-emerald-600">
                {benefit.icon}
              </div>
              <span className="text-base font-semibold text-gray-900 pt-1">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Cform() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-blue-200/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-emerald-200/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <ContactFormComponent />
          </div>

          <div className="lg:col-span-3">
            <CompanyHighlights />
          </div>
        </div>
      </div>
    </section>
  );
}

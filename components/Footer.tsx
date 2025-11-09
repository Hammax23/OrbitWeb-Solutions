import Image from "next/image";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const companyLinks = ["About Us", "Services", "Features", "Our Pricing", "Latest News"];
  const supportLinks = ["FAQ's", "Privacy Policy", "Terms & Conditions", "Team", "Contact Us"];

  return (
    <footer
      className="bg-slate-50 relative"
      style={{
        backgroundImage: "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Logo + blurb */}
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9">
                  <Image
                    src="/logo1.png"
                    alt="Company Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <h2
  style={{
    fontSize: "28px",
    fontWeight: "700",
    background: "linear-gradient(90deg, #1e3a5f 0%, #4b8ac3 60%,#4b8ac3 20% )",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    lineHeight: "1.2",
    display: "inline-block",
  }}
>
  WebOrbit Sol
</h2>

              </div>

              <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
                At WebOrbit Solution, we specialize in delivering innovative and custom web solutions that drive growth, enhance brand presence, and elevate user experiences. With a focus on quality, precision, and creativity, our team crafts digital solutions that meet your unique business needs. Whether you're a startup or an established enterprise, we work with you to turn your vision into a seamless online experience.
              </p>
            </div>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-gray-900 mb-6">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                    data-testid={`link-company-${link.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-gray-900 mb-6">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                    data-testid={`link-support-${link
                      .toLowerCase()
                      .replace(/\s+/g, "-")
                      .replace(/'/g, "")}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold text-gray-900 mb-6">Address</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">
                 444 Alaska Avenue Suite #CCI571, Torrance
                  <br />
                   USA
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <a
                  href="mailto:startp@gmail.com"
                  className="text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                  data-testid="link-email"
                >
                  Email: contact@weborbitsolution.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <a
                  href="tel:+13219847654"
                  className="text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                  data-testid="link-phone"
                >
                  Phone: +1 (415) 834-6442
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-emerald-300 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 hover:-translate-y-0.5 transition-all"
                  data-testid="link-facebook"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-emerald-300 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 hover:-translate-y-0.5 transition-all"
                  data-testid="link-twitter"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-emerald-300 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 hover:-translate-y-0.5 transition-all"
                  data-testid="link-instagram"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-emerald-300 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 hover:-translate-y-0.5 transition-all"
                  data-testid="link-linkedin"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-sm text-gray-600 text-center">
            Copyright © 2025 WebOrbit Sol. All rights reserved by{" "}
            <a href="#" className="text-emerald-600 hover:underline font-medium" data-testid="link-envytheme">
              WebOrbit Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

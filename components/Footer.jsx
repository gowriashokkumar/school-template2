"use client";

import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const Facebook = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const Instagram = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const Youtube = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.5 7.1C2.1 8.5 2 10.2 2 12s.1 3.5.5 4.9c.7 2.7 3 3.6 8.5 3.6s7.8-.9 8.5-3.6c.4-1.4.5-3.1.5-4.9s-.1-3.5-.5-4.9C18.8 4.4 16.5 3.5 11 3.5s-7.8.9-8.5 3.6z"/><path d="M10 15l5-3-5-3v6z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-primary text-tertiary pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 pb-14">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>

              <div>
                <h2 className="text-2xl font-bold font-montserrat text-white">
                  Royal Challengers School
                </h2>

                <p className="text-secondary text-xs uppercase tracking-[0.3em] mt-1">
                  Est. 1995
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <div
                  key={i}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all duration-300 cursor-pointer"
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6 font-montserrat">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {[
                "About Us",
                "Academics",
                "Admissions",
                "Facilities",
                "Gallery",
                "News & Events",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-tertiary/70 hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6 font-montserrat">
              Programs
            </h3>

            <ul className="space-y-4">
              {[
                "Primary School",
                "Middle School",
                "Secondary School",
                "Senior Secondary",
                "CBSE Curriculum",
                "Sports & Activities",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-tertiary/70 hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6 font-montserrat">
              Contact
            </h3>

            <div className="space-y-5">
              <div className="flex gap-4">
                <MapPin size={18} className="text-secondary mt-1" />

                <p className="text-tertiary/70">
                  Chennai, Tamil Nadu
                </p>
              </div>

              <div className="flex gap-4 items-center">
                <Phone size={18} className="text-secondary" />

                <p className="text-tertiary/70">
                  +91 98765 43210
                </p>
              </div>

              <div className="flex gap-4 items-center">
                <Mail size={18} className="text-secondary" />

                <p className="text-tertiary/70">
                  abcschool@gmail.com
                </p>
              </div>
            </div>

            <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-5">
              <h4 className="text-secondary font-bold mb-3">
                School Hours
              </h4>

              <div className="space-y-1 text-tertiary/70 text-sm">
                <p>Mon – Fri : 8:00 AM – 4:00 PM</p>
                <p>Saturday : 8:00 AM – 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-tertiary/50 text-sm">
            © {new Date().getFullYear()} Royal Challengers School
          </p>

          <div className="flex items-center gap-6 flex-wrap justify-center">
            {["Privacy Policy", "Terms", "Accessibility"].map((item, i) => (
              <a
                key={i}
                href="#"
                className="text-tertiary/50 hover:text-secondary text-sm transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const Facebook = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const Instagram = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const Linkedin = ({ className, size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function ContactPage() {
  return (
    <main className="bg-tertiary text-neutral overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#001736] via-primary to-[#003B7A] text-white flex flex-col items-center text-center px-6 py-16 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/40 rounded-full blur-[100px] mix-blend-screen"></div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-sm font-semibold tracking-widest mb-6">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-montserrat font-bold mb-4 tracking-tight leading-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-[#E5C17A]">Us</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-inter text-tertiary/80 font-light px-4">
            We would love to hear from you. Reach out for admissions, inquiries, or any information.
          </p>
        </motion.div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          
          {/* Left Column - Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-primary font-montserrat mb-6">Contact Information</h2>
              <p className="text-neutral/80 text-lg leading-relaxed">
                Whether you have a question about our curriculum, admission process, or just want to connect, our team is ready to answer all your queries.
              </p>
            </div>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-tertiary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                  <MapPin className="text-secondary group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">Address & Map</h4>
                  <p className="text-neutral/80">
                    Royal Challengers School Campus, 123 Education Lane,<br />
                    Knowledge City, State 456789
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-tertiary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                  <Phone className="text-secondary group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">Phone</h4>
                  <p className="text-neutral/80">+1 (800) 123-4567</p>
                  <p className="text-neutral/80">+1 (800) 987-6543</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-tertiary rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                  <Mail className="text-secondary group-hover:text-white transition-colors" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">Email</h4>
                  <p className="text-neutral/80">info@abcschool.edu</p>
                  <p className="text-neutral/80">admissions@abcschool.edu</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <h4 className="text-xl font-bold text-primary mb-6">Social Media Links</h4>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center hover:bg-secondary hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <Icon className="text-primary group-hover:text-white" size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-tertiary p-10 rounded-[2rem] shadow-[0_20px_40px_rgb(0,0,0,0.05)] border border-neutral/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
              
              <h3 className="text-3xl font-bold text-primary font-montserrat mb-8 relative z-10">
                Enquiry Form
              </h3>

              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 rounded-xl bg-white border border-neutral/10 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 rounded-xl bg-white border border-neutral/10 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-5 py-4 rounded-xl bg-white border border-neutral/10 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-5 py-4 rounded-xl bg-white border border-neutral/10 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary">Your Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl bg-white border border-neutral/10 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button className="w-full py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-colors duration-300 group">
                  <span>Send Message</span>
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Map Full Width */}
      <section className="h-[400px] w-full bg-neutral/10 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112028.98929760773!2d77.12356515438883!3d28.663189914275034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1709110000000!5m2!1sen!2sin" 
          className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}

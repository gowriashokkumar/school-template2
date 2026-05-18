"use client";
import { motion } from "framer-motion";
import { BookOpen, FlaskConical, MonitorPlay, Bus, Trophy, Mic2, ShieldCheck, ArrowRight, CheckCircle, MapPin } from "lucide-react";

const facilities = [
  {
    id: "library",
    title: "Library",
    icon: BookOpen,
    desc: "Our spacious and well-stocked library provides students with access to thousands of books, journals, digital resources, and reference materials that encourage reading, research, and lifelong learning.",
    img: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1000&auto=format&fit=crop",
    highlight: "5000+ Books"
  },
  {
    id: "science-labs",
    title: "Science Labs",
    icon: FlaskConical,
    desc: "The school offers fully equipped Physics, Chemistry, and Biology laboratories designed to promote hands-on learning, scientific exploration, and practical experimentation.",
    img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop",
    highlight: "Safety Certified"
  },
  {
    id: "computer-labs",
    title: "Computer Labs",
    icon: MonitorPlay,
    desc: "Our advanced computer laboratories feature modern systems, high-speed internet, and updated software to help students develop digital literacy and technical skills.",
    img: "/images/computerlab.jpg",
    highlight: "High-Speed WiFi"
  },
  {
    id: "transport",
    title: "Transport Facility",
    icon: Bus,
    desc: "The school provides safe and reliable transportation services with GPS-enabled buses covering major routes across the city for the convenience of students and parents.",
    img: "https://images.unsplash.com/photo-1554672408-730436b60dde?q=80&w=1000&auto=format&fit=crop",
    highlight: "GPS Tracked"
  },
  {
    id: "sports",
    title: "Sports Facilities",
    icon: Trophy,
    desc: "We encourage physical fitness and teamwork through world-class sports infrastructure including playgrounds, indoor courts, athletics tracks, and professional coaching support.",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop",
    highlight: "Olympic Arena"
  },
  {
    id: "auditorium",
    title: "Auditorium",
    icon: Mic2,
    desc: "Our modern auditorium hosts seminars, cultural programs, competitions, and school events with advanced audio-visual systems and comfortable seating arrangements.",
    img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000&auto=format&fit=crop",
    highlight: "1000+ Seating"
  },
  {
    id: "safety",
    title: "Safety & Security",
    icon: ShieldCheck,
    desc: "Student safety is our highest priority. The campus is monitored with CCTV surveillance, trained security personnel, emergency response systems, and secure entry management.",
    img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000&auto=format&fit=crop",
    highlight: "24/7 Monitored"
  }
];

const highlights = [
  "Smart Infrastructure",
  "Student-Friendly Environment",
  "Technology-Enabled Learning",
  "Eco-Friendly Campus"
];

const galleryImages = [
  "/images/schoolcampus.avif",
  "/images/schoolcampus1.jpg",
  "/images/schoolcampus3.jpg",
  "/images/schoolcampus2.jpg"
];

export default function FacilitiesPage() {
  return (
    <main className="bg-tertiary text-neutral font-inter min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center pt-28 lg:pt-36 pb-16 overflow-hidden bg-[#001736]">
        {/* Full-width campus image with Gradient overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop" 
            alt="Campus" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#001736]/80 via-primary/60 to-tertiary" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-bold tracking-widest uppercase text-sm mb-6 backdrop-blur-md border border-secondary/20">
              Discover Our Campus
            </span>
            <h1 className="text-4xl md:text-5xl font-bold font-montserrat text-white leading-tight mb-4 tracking-tight">
              World-Class Campus <br /> <span className="text-secondary">Facilities</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-16">
              Providing students with a safe, innovative, and inspiring environment for learning and growth.
            </p>
          </motion.div>

          {/* Floating Stats Cards using Glassmorphism */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto">
            {[
              { label: "Smart Classrooms", value: "25+" },
              { label: "Modern Labs", value: "10" },
              { label: "Books", value: "5000+" },
              { label: "Sports Arena", value: "Olympic" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.5 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="text-3xl md:text-4xl font-black text-secondary font-montserrat mb-1">{stat.value}</div>
                <div className="text-white/80 text-sm md:text-base font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Facility Cards Section */}
      <section className="py-16 max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, i) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-[2rem] overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] border border-neutral/5 transition-all duration-500 flex flex-col"
              >
                {/* Image Area */}
                <div className="h-56 relative overflow-hidden">
                  <img 
                    src={facility.img} 
                    alt={facility.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Highlight Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                    <CheckCircle size={14} className="text-secondary" /> {facility.highlight}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon size={24} />
                  </div>
                  
                  <h3 className="text-2xl font-bold font-montserrat text-primary mb-4 group-hover:text-secondary transition-colors">
                    {facility.title}
                  </h3>
                  
                  <p className="text-neutral/70 leading-relaxed text-sm md:text-base flex-1">
                    {facility.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Why Our Campus Stands Out */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">The ABC Advantage</span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-8 leading-tight">
              Why Our Campus Stands Out
            </h2>
            <div className="space-y-6">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-secondary transition-colors">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <span className="text-xl font-medium text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-secondary rounded-[2rem] translate-x-6 translate-y-6 opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
              alt="Students" 
              className="relative w-full h-[500px] object-cover rounded-[2rem] shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 4. Campus Gallery Preview (Masonry style) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-4">Campus Gallery Preview</h2>
          <p className="text-neutral/60 max-w-2xl mx-auto">Take a glimpse into the beautiful environment our students experience every day.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : i === 3 ? 'md:col-span-2 md:row-span-1' : ''}`}
            >
              <img 
                src={src} 
                alt="Gallery Preview" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-24 bg-tertiary relative overflow-hidden border-t border-neutral/5">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <MapPin size={32} className="text-secondary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black font-montserrat text-primary mb-6">
            Experience Our Campus
          </h2>
          <p className="text-neutral/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Reading about our facilities is one thing, seeing them in person is another. Come and take a tour of Royal Challengers School to feel the vibrant atmosphere yourself.
          </p>
          <button className="bg-secondary text-primary px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgb(197,160,89,0.3)] transition-all duration-300">
            Book Campus Tour <ArrowRight size={20} />
          </button>
        </div>
      </section>

    </main>
  );
}

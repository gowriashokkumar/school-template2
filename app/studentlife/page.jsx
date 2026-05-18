"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Users, Palette, Shield, ChevronRight, Award, Star } from "lucide-react";
import { GiTrophy, GiRunningShoe, GiPublicSpeaker } from "react-icons/gi";

const lifePillars = [
  {
    id: "clubs",
    title: "Clubs & Activities",
    icon: Palette,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
    desc: "From Robotics to Drama, our diverse clubs foster creativity and leadership beyond the classroom."
  },
  {
    id: "sports",
    title: "Sports & Games",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop",
    desc: "State-of-the-art facilities and elite coaching to nurture physical fitness and a competitive spirit."
  },
  {
    id: "cultural",
    title: "Cultural Events",
    icon: Star,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop",
    desc: "Celebrating diversity through music, dance, and art festivals throughout the academic year."
  },
  {
    id: "ncc",
    title: "NCC / NSS",
    icon: Shield,
    image: "/images/nccnss.png",
    desc: "Instilling discipline, patriotism, and social responsibility through community service and training."
  }
];

const councilMembers = [
  { role: "School Captain", name: "Rahul Verma", image: "/images/student2.jpg" },
  { role: "Vice Captain", name: "Sneha Sharma", image: "/images/student2.jpg" },
  { role: "Sports Captain", name: "Karan Singh", image: "/images/student2.jpg" },
  { role: "Cultural Secretary", name: "Ananya Patel", image: "/images/student2.jpg" },
];

export default function StudentLifePage() {
  const [activeHover, setActiveHover] = useState(lifePillars[0].id);

  return (
    <main className="bg-tertiary text-neutral overflow-hidden min-h-screen">
      
      {/* Immersive Typographic Hero */}
      <section className="relative min-h-[50vh] py-16 flex items-center px-6 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/4" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-bold text-sm uppercase tracking-widest mb-6">
              <Users size={16} /> Campus Experience
            </div>
            <h1 className="text-5xl md:text-6xl font-black font-montserrat text-primary leading-[1.1] tracking-tighter mb-6">
              Life <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-[#E5C17A]">Beyond</span> <br />
              Books
            </h1>
            <p className="text-neutral/70 text-lg md:text-xl max-w-md font-light">
              Discover a vibrant ecosystem where passion meets opportunity. Every day is a chance to grow, lead, and shine.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative h-[500px]"
          >
            {/* Floating Image Composition */}
            <motion.img 
              animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop" 
              className="absolute top-0 right-10 w-64 h-80 object-cover rounded-[2rem] shadow-2xl z-20"
            />
            <motion.img 
              animate={{ y: [10, -10, 10] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1000&auto=format&fit=crop" 
              className="absolute bottom-10 left-10 w-72 h-64 object-cover rounded-[2rem] shadow-2xl z-10 border-4 border-white"
            />
          </motion.div>
        </div>
      </section>

      {/* Interactive Expanding Accordion Gallery - Super Trendy */}
      <section className="py-16 bg-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">Explore the Campus</h2>
          <p className="text-white/60 max-w-2xl text-lg">Tap or hover to expand and explore the core pillars of our student life.</p>
        </div>

        <div className="max-w-[100rem] mx-auto px-6 flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]">
          {lifePillars.map((pillar) => {
            const isActive = activeHover === pillar.id;
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                onMouseEnter={() => setActiveHover(pillar.id)}
                onClick={() => setActiveHover(pillar.id)}
                className={`relative rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  isActive ? "lg:flex-[4] h-[320px] lg:h-full" : "lg:flex-1 h-[84px] lg:h-full"
                }`}
              >
                <img 
                  src={pillar.image} 
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${isActive ? "scale-105" : "scale-100 grayscale opacity-50"}`}
                  alt={pillar.title}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-80"}`} />
                
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end h-full">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-500 ${isActive ? "scale-100 animate-pulse" : "scale-75"}`}>
                      <Icon size={20} className={isActive ? "text-secondary" : "text-white"} />
                    </div>
                    
                    <h3 className={`font-montserrat font-bold transition-all duration-500 ${
                      isActive 
                        ? "text-xl sm:text-3xl text-white font-extrabold" 
                        : "text-lg text-white/80 lg:-rotate-90 lg:origin-bottom-left lg:absolute lg:bottom-12 lg:left-10 lg:whitespace-nowrap"
                    }`}>
                      {pillar.title}
                    </h3>
                  </div>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-3 sm:mt-4 pl-0 lg:pl-14"
                      >
                        <p className="text-white/80 max-w-md line-clamp-3 text-sm sm:text-base md:text-lg leading-relaxed">{pillar.desc}</p>
                        <button className="mt-4 flex items-center gap-2 text-secondary font-bold text-xs sm:text-sm uppercase tracking-wider hover:text-white transition-colors">
                          Learn More <ChevronRight size={16} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Competitions - Professional Redesign */}
      <section className="py-24 relative bg-tertiary overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-[0.025] pointer-events-none select-none">
          <h2 className="text-[20vw] font-black font-montserrat whitespace-nowrap text-primary">COMPETE</h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-secondary/15 text-secondary border border-secondary/30 text-xs font-bold tracking-widest mb-5">
              <Award size={14} /> HALL OF CHAMPIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-montserrat text-primary mb-5 leading-tight">
              Competitions
            </h2>
            <p className="text-neutral/60 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Our students constantly challenge themselves at inter-school, state, and national level competitions, bringing home laurels in academics, sports, and arts.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: GiTrophy,
                accent: "#EAB308",
                accentBg: "bg-[#FEF9C3]",
                accentText: "text-[#854D0E]",
                accentBorder: "border-[#EAB308]/30",
                tag: "ACADEMICS",
                title: "National Olympiads",
                desc: "Gold medalists in Mathematics and Physics Olympiads at the national and international stage.",
                stat: "12+",
                statLabel: "Gold Medals",
              },
              {
                icon: GiRunningShoe,
                accent: "#3B82F6",
                accentBg: "bg-blue-50",
                accentText: "text-blue-700",
                accentBorder: "border-blue-200",
                tag: "SPORTS",
                title: "State Athletics",
                desc: "Overall champions in the Under-19 category for 3 consecutive years at the State Athletics Meet.",
                stat: "3×",
                statLabel: "Consecutive Wins",
              },
              {
                icon: GiPublicSpeaker,
                accent: "#8B5CF6",
                accentBg: "bg-purple-50",
                accentText: "text-purple-700",
                accentBorder: "border-purple-200",
                tag: "LEADERSHIP",
                title: "Debate Championships",
                desc: "Winners of the prestigious Model United Nations (MUN) best delegation award.",
                stat: "50+",
                statLabel: "Trophies Won",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-[1.75rem] p-8 shadow-[0_4px_24px_rgba(0,40,85,0.07)] border border-neutral/8 hover:shadow-[0_16px_48px_rgba(0,40,85,0.13)] transition-all duration-400 flex flex-col gap-6 cursor-default"
                >
                  {/* Top row: icon + tag */}
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-14 h-14 rounded-2xl ${item.accentBg} flex items-center justify-center`}
                      style={{ color: item.accent }}
                    >
                      <Icon size={26} strokeWidth={2} />
                    </motion.div>
                    <span className={`text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full border ${item.accentBg} ${item.accentText} ${item.accentBorder}`}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & desc */}
                  <div>
                    <h3 className="text-xl font-bold text-primary font-montserrat mb-2 group-hover:text-secondary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-neutral/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-neutral/8" />

                  {/* Stat */}
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-black font-montserrat" style={{ color: item.accent }}>
                      {item.stat}
                    </span>
                    <span className="text-neutral/50 text-sm font-semibold pb-1 uppercase tracking-wider">
                      {item.statLabel}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Council - Interactive Orbit/Grid */}
      <section className="py-16 bg-[#001736] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
                <Shield size={16} /> Student Leadership
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold font-montserrat text-white leading-tight">
                Meet the <br />Student Council
              </h3>
            </div>
            <p className="text-white/60 max-w-md text-lg pb-2">
              Elected by their peers, the student council represents the voice of the student body and leads campus initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {councilMembers.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-secondary font-bold text-sm tracking-wider uppercase mb-1">
                    {member.role}
                  </div>
                  <h4 className="text-2xl font-bold font-montserrat text-white">{member.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}

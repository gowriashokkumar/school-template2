"use client";
import { motion } from "framer-motion";
import { Trophy, Medal, Star, Award, GraduationCap } from "lucide-react";

const toppers = [
  { name: "Aarav Sharma", grade: "Grade 12 (Science)", score: "99.2%", image: "/images/student2.jpg" },
  { name: "Rohan Gupta", grade: "Grade 10", score: "99.0%", image: "/images/student2.jpg" },
  { name: "Priya Patel", grade: "Grade 12 (Commerce)", score: "98.8%", image: "/images/student2.jpg" },
  { name: "Anjali Verma", grade: "Grade 10", score: "98.5%", image: "/images/student2.jpg" },
];

const olympiads = [
  {
    name: "Aarav Mehta",
    subject: "International Math Olympiad",
    rank: "GLOBAL RANK: 03",
    badge: "GOLD",
    badgeColor: "bg-[#EAB308] text-[#713F12]",
    ringColor: "border-[#EAB308]",
    rankBg: "bg-gray-100 text-neutral border border-gray-300",
    image: "/images/student2.jpg",
  },
  {
    name: "Priya Nair",
    subject: "Physics World Challenge",
    rank: "NATIONAL GOLD",
    badge: null,
    badgeColor: "",
    ringColor: "border-gray-300",
    rankBg: "bg-primary/10 text-primary border border-primary/20",
    image: "/images/student2.jpg",
  },
  {
    name: "Rohan Iyer",
    subject: "Linguistic Olympiad",
    rank: "99.8 PERCENTILE",
    badge: "ELITE",
    badgeColor: "bg-[#EAB308] text-[#713F12]",
    ringColor: "border-[#EAB308]",
    rankBg: "bg-gray-100 text-neutral border border-gray-300",
    image: "/images/student2.jpg",
  },
  {
    name: "Sneha Kapoor",
    subject: "National Science Olympiad",
    rank: "STATE TOPPER",
    badge: "GOLD",
    badgeColor: "bg-[#EAB308] text-[#713F12]",
    ringColor: "border-[#EAB308]",
    rankBg: "bg-gray-100 text-neutral border border-gray-300",
    image: "/images/student2.jpg",
  },
  {
    name: "Dev Sharma",
    subject: "Cyber Olympiad",
    rank: "NATIONAL SILVER",
    badge: null,
    badgeColor: "",
    ringColor: "border-gray-300",
    rankBg: "bg-primary/10 text-primary border border-primary/20",
    image: "/images/student2.jpg",
  },
  {
    name: "Ananya Singh",
    subject: "Biology Olympiad",
    rank: "GLOBAL RANK: 12",
    badge: "ELITE",
    badgeColor: "bg-[#EAB308] text-[#713F12]",
    ringColor: "border-[#EAB308]",
    rankBg: "bg-gray-100 text-neutral border border-gray-300",
    image: "/images/student2.jpg",
  },
];

const awards = [
  { title: "Best Green Campus Award 2024", desc: "Recognized by the Ministry of Environment.", icon: Star },
  { title: "Excellence in EdTech Integration", desc: "Awarded by the National Education Council.", icon: Award },
  { title: "Top 10 Schools in Region", desc: "Ranked by Times Education Survey 2023.", icon: Trophy },
];

export default function AchievementsPage() {
  return (
    <main className="bg-tertiary text-neutral min-h-screen overflow-hidden">
      
      {/* Page Header */}
      <section className="relative bg-primary pt-16 lg:pt-24 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#001736] to-transparent z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold tracking-widest mb-4">
                HALL OF FAME
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-montserrat leading-tight">
                Student <span className="text-secondary">Achievements</span>
              </h1>
              <p className="text-lg text-white/70 font-light max-w-xl">
                Recognizing the outstanding milestones our students have reached in academics, sports, and co-curricular pursuits.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex gap-4"
            >
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center w-36">
                <Trophy className="text-secondary mx-auto mb-3" size={28} />
                <p className="text-white font-bold text-3xl mb-1">150+</p>
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold">Awards</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center w-36">
                <Medal className="text-secondary mx-auto mb-3" size={28} />
                <p className="text-white font-bold text-3xl mb-1">50+</p>
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold">National</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academic Toppers */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Academic Toppers</h2>
          <p className="text-neutral/70 max-w-2xl mx-auto text-sm">Setting new benchmarks of brilliance in board examinations.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toppers.map((student, i) => {
            const isFirst = i === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-200 text-center hover:-translate-y-2 transition-all duration-300 relative group"
              >
                <div className="relative w-20 h-20 mx-auto mb-5 mt-1">
                  <div className={`absolute inset-[-4px] rounded-full border-2 ${isFirst ? 'border-[#EAB308]' : 'border-gray-300'}`}></div>
                  <img src={student.image} alt={student.name} className="relative w-full h-full object-cover rounded-full border-4 border-white z-10 bg-white" />
                  
                  {/* Rank Badge */}
                  <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] z-20 border-2 border-white shadow-sm ${isFirst ? 'bg-[#FDE047] text-[#854D0E]' : 'bg-gray-200 text-gray-600'}`}>
                    {i + 1}{i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-neutral mb-1">{student.name}</h3>
                <p className="text-gray-500 text-[9px] uppercase tracking-[0.15em] font-semibold mb-5">{student.grade}</p>
                
                <div className={`mx-auto w-[90%] py-2 rounded-lg text-2xl font-bold tracking-tight ${isFirst ? 'bg-[#FEF9C3]/70 text-[#854D0E]' : 'bg-gray-200/50 text-neutral'}`}>
                  {student.score}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Sports Achievements */}
      <section className="py-16 bg-[#001736] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-3">Sports Achievements</h2>
              <p className="text-white/70 text-sm">Dominating the field at state and national levels.</p>
            </div>
            <div className="bg-secondary/20 text-secondary px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2">
              <Medal size={16} /> 50+ Gold Medals
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden md:h-80 group"
            >
              <img src="/images/basketballchampions.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="National Basketball Champions" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001736] via-[#001736]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold font-montserrat mb-2">National Basketball Champions</h3>
                <p className="text-white/80 text-sm">Under-19 Boys Team secures the consecutive national title.</p>
              </div>
            </motion.div>

            <div className="flex flex-col gap-4">
              {[
                { title: "Athletics State Meet", desc: "12 Gold, 5 Silver Medals", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=500&auto=format&fit=crop" },
                { title: "Inter-School Swimming", desc: "Overall Championship Trophy", img: "/images/interswin.png" },
                { title: "Regional Badminton", desc: "Singles Winners", img: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=500&auto=format&fit=crop" },
              ].map((sport, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-center bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <img src={sport.img} className="w-20 h-20 rounded-lg object-cover" alt="Sport" />
                  <div>
                    <h4 className="text-lg font-bold mb-1">{sport.title}</h4>
                    <p className="text-secondary text-sm">{sport.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Olympiad Winners */}
      <section className="py-20 bg-[#F8F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/15 text-secondary border border-secondary/30 text-xs font-bold tracking-widest mb-4">
              HALL OF CHAMPIONS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">
              Olympiad Winners
            </h2>
            <p className="text-neutral/60 max-w-xl mx-auto text-sm">
              Our students compete at the highest levels — nationally and globally — bringing home medals that define excellence.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {olympiads.map((winner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.10)" }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center transition-shadow duration-300 cursor-default"
              >
                {/* Avatar with ring + badge */}
                <div className="relative mb-6">
                  <div className={`w-24 h-24 rounded-full border-[3px] ${winner.ringColor} p-[3px] bg-white`}>
                    <img
                      src={winner.image}
                      alt={winner.name}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                  </div>
                  {winner.badge && (
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, type: "spring", stiffness: 260, damping: 18 }}
                      className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-widest shadow-sm ${winner.badgeColor}`}
                    >
                      {winner.badge}
                    </motion.span>
                  )}
                </div>

                {/* Name & Subject */}
                <h3 className="text-lg font-bold text-neutral font-montserrat mb-1 leading-snug">
                  {winner.name}
                </h3>
                <p className="text-neutral/50 text-sm mb-5">{winner.subject}</p>

                {/* Rank pill */}
                <span className={`inline-block px-4 py-1.5 rounded-md text-[11px] font-extrabold tracking-widest ${winner.rankBg}`}>
                  {winner.rank}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

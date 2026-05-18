"use client";
import { motion } from "framer-motion";
import {
  BookOpen, GraduationCap, FlaskConical, Monitor,
  Star, Trophy, Brain, Layers, CheckCircle, ArrowRight,
  Microscope, Atom, Dna, Computer
} from "lucide-react";

/* ── DATA ── */
const curriculum = [
  { label: "Pre-KG to Grade 12", detail: "Matric + Higher Secondary", icon: GraduationCap },
  { label: "CBSE Affiliated", detail: "Nationally Recognised Board", icon: BookOpen },
  { label: "4,200+ Students", detail: "Across all grades", icon: Layers },
  { label: "110+ Classrooms", detail: "Smart & well-equipped", icon: Monitor },
];

const excellence = [
  { stat: "100%", label: "Board Results", sub: "Consistent pass rate" },
  { stat: "98%", label: "Grade 12 Pass Rate", sub: "2023–24" },
  { stat: "43+", label: "Students scored 95%+", sub: "CBSE Board 2024" },
  { stat: "12", label: "National Olympiad Medals", sub: "Science & Math 2024" },
];

const specialPrograms = [
  {
    icon: Brain,
    title: "AI-Based NEET / JEE Foundation",
    desc: "In-campus NEET & JEE coaching powered by adaptive AI tools, personalised study plans, and expert faculty.",
    tag: "In-Campus",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: Monitor,
    title: "Smart Class Learning",
    desc: "Interactive digital classrooms with smart boards, multimedia content, and real-time student engagement tools.",
    tag: "Technology",
    color: "bg-violet-50 border-violet-200",
    iconColor: "text-violet-600",
    tagColor: "bg-violet-100 text-violet-700",
  },
  {
    icon: BookOpen,
    title: "Exam Preparation Support",
    desc: "Dedicated exam prep sessions, mock tests, doubt-clearing workshops, and one-on-one mentoring for board exams.",
    tag: "Academic",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    icon: Star,
    title: "Strong Subject Training",
    desc: "Specialised subject training by experienced faculty ensuring deep conceptual clarity and application skills.",
    tag: "Excellence",
    color: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-600",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
];

const departments = [
  { name: "Physics Lab", icon: Atom, img: "/images/schoolcampus1.jpg", desc: "Fully equipped with modern apparatus for hands-on experiments." },
  { name: "Chemistry Lab", icon: FlaskConical, img: "/images/schoolcampus2.jpg", desc: "Safety-certified lab with complete reagent sets and fume hoods." },
  { name: "Biology Lab", icon: Dna, img: "/images/biologylab.png", desc: "Microscopes, specimens, and dissection tools for life science exploration." },
  { name: "Computer Lab", icon: Computer, img: "/images/computerlab.jpg", desc: "High-speed internet, latest systems, and coding environments." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function AcademicsPage() {
  return (
    <main className="bg-tertiary text-neutral overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative bg-primary overflow-hidden pt-16 lg:pt-24 pb-20">
        <div className="absolute inset-0">
          <img src="/images/schoolcampus.avif" alt="Campus" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold tracking-widest mb-5">
              ACADEMICS
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-montserrat text-white leading-tight mb-5">
              Excellence in <br />
              <span className="text-secondary">Education</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl font-light leading-relaxed mb-8">
              From Pre-KG to Grade 12, we deliver a rigorous, joyful, and holistic academic experience that prepares students for life.
            </p>
            <div className="flex flex-wrap gap-4">
              {["Pre-KG to Grade 12", "CBSE Affiliated", "100% Results", "NEET & JEE Coaching"].map((tag, i) => (
                <span key={i} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full">
                  <CheckCircle size={12} className="text-secondary" /> {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 1. CURRICULUM ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <BookOpen size={14} /> Section 01
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Curriculum</h2>
            <p className="text-neutral/60 max-w-2xl text-base leading-relaxed">
              Our curriculum spans Pre-KG to Grade 12 under the CBSE board, offering Matric and Higher Secondary streams with a strong foundation in academics and life skills.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: image */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-80 group">
              <img src="/images/campus_exterior.png" alt="Students" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-bold font-montserrat text-xl">Pre-KG to Grade 12</p>
                <p className="text-secondary text-sm font-semibold">Matric + Higher Secondary</p>
              </div>
            </motion.div>

            {/* Right: cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {curriculum.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                    className="bg-tertiary border border-neutral/10 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <p className="font-bold text-primary font-montserrat text-sm mb-1">{item.label}</p>
                    <p className="text-neutral/50 text-xs">{item.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ACADEMIC EXCELLENCE ── */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Trophy size={14} /> Section 02
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mb-3">Academic Excellence</h2>
            <p className="text-white/60 max-w-2xl text-base leading-relaxed">
              Our students consistently achieve outstanding results through strong subject training, dedicated faculty, and a culture of excellence.
            </p>
          </motion.div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {excellence.map((item, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 text-center hover:bg-white/10 transition-colors duration-300">
                <p className="text-4xl font-bold font-montserrat text-secondary mb-2">{item.stat}</p>
                <p className="text-white font-semibold text-sm mb-1">{item.label}</p>
                <p className="text-white/40 text-xs">{item.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Two-col feature */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h3 className="text-2xl font-bold font-montserrat text-white mb-4">Strong Subject Training</h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Every subject is taught by experienced, qualified faculty who go beyond textbooks — building conceptual clarity, analytical thinking, and exam readiness in every student.
              </p>
              <ul className="space-y-3">
                {["Expert faculty with PG & PhD qualifications", "Regular doubt-clearing sessions", "Subject-wise performance tracking", "Personalised attention for every student"].map((pt, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70 text-sm">
                    <CheckCircle size={16} className="text-secondary flex-shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-72 group">
              <img src="/images/schoolcampus3.jpg" alt="Excellence" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. SPECIAL PROGRAMS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14 text-center">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Star size={14} /> Section 03
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Special Programs</h2>
            <p className="text-neutral/60 max-w-2xl mx-auto text-base leading-relaxed">
              Beyond the standard curriculum, we offer specialised programs that give students a competitive edge in academics and beyond.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {specialPrograms.map((prog, i) => {
              const Icon = prog.icon;
              return (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`border-2 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl ${prog.color}`}>
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm`}>
                      <Icon size={24} className={prog.iconColor} />
                    </div>
                    <span className={`text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full ${prog.tagColor}`}>
                      {prog.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-montserrat text-primary mb-2">{prog.title}</h3>
                  <p className="text-neutral/60 text-sm leading-relaxed">{prog.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. DEPARTMENTS / LABS ── */}
      <section className="py-20 bg-tertiary">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <FlaskConical size={14} /> Section 04
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Departments & Labs</h2>
            <p className="text-neutral/60 max-w-2xl text-base leading-relaxed">
              State-of-the-art laboratories and departments that bring learning to life through hands-on experimentation and discovery.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, i) => {
              const Icon = dept.icon;
              return (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl overflow-hidden border border-neutral/10 shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-44 overflow-hidden">
                    <img src={dept.img} alt={dept.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                        <Icon size={16} className="text-primary" />
                      </div>
                      <p className="text-white font-bold font-montserrat text-sm">{dept.name}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-neutral/60 text-sm leading-relaxed">{dept.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-secondary font-bold text-xs group-hover:gap-2 transition-all duration-300">
                      Learn More <ArrowRight size={12} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/images/schoolbuilding.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4">
              Ready to Join <span className="text-secondary">Royal Challengers School?</span>
            </h2>
            <p className="text-white/60 mb-8 text-lg">
              Give your child the academic foundation they deserve. Admissions are open for all grades.
            </p>
            <a href="/admissions"
              className="inline-flex items-center gap-2 bg-secondary text-primary px-8 py-4 rounded-full font-bold text-base hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(197,160,89,0.4)] transition-all duration-300">
              Apply Now <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

    </main>
  );
}

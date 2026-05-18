"use client";
import { motion } from "framer-motion";
import {
  CheckCircle, Star, Award, Heart, Lightbulb,
  Shield, Users, Target, Eye, ArrowRight
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.1 } }),
};

const journey = [
  { year: "2001", title: "Founded", desc: "Royal Challengers School was established with a vision to provide quality education to every child in the community." },
  { year: "2005", title: "First Batch", desc: "Our first Grade 12 batch achieved 100% results, setting the standard for academic excellence." },
  { year: "2010", title: "Expansion", desc: "New campus wing added — Science labs, computer centre, and a 1000-seat auditorium inaugurated." },
  { year: "2015", title: "Recognition", desc: "Awarded Best School in the Region by the State Education Board for consistent academic performance." },
  { year: "2020", title: "Digital Leap", desc: "Launched smart classrooms, AI-based learning tools, and online parent communication portals." },
  { year: "Present", title: "4,200+ Students", desc: "Today we stand as one of the most trusted schools, nurturing future leaders across all disciplines." },
];

const coreValues = [
  { icon: Shield, label: "Discipline", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Star, label: "Excellence", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: Lightbulb, label: "Innovation", color: "text-violet-600", bg: "bg-violet-50" },
  { icon: CheckCircle, label: "Integrity", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Heart, label: "Respect", color: "text-rose-600", bg: "bg-rose-50" },
  { icon: Users, label: "Service", color: "text-sky-600", bg: "bg-sky-50" },
];

export default function AboutPage() {
  return (
    <main className="bg-tertiary text-neutral overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative bg-primary pt-16 lg:pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/schoolcampus.avif" alt="Campus" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold tracking-widest mb-5">
              ABOUT US
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-montserrat text-white leading-tight mb-5">
              Building <span className="text-secondary">Future Leaders</span><br />Since 2001
            </h1>
            <p className="text-white/70 text-lg max-w-2xl font-light leading-relaxed">
              Royal Challengers School has been a beacon of academic excellence, character building, and holistic development for over two decades.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 1. OUR JOURNEY ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Star size={14} /> Section 01
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Our Journey</h2>
            <p className="text-neutral/60 max-w-2xl text-base">From a humble beginning in 2001 to a thriving institution of 4,200+ students — our story is one of passion, perseverance, and purpose.</p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-primary/30 to-transparent -translate-x-1/2" />

            <div className="space-y-10">
              {journey.map((item, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-12 items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-md z-10 mt-1" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                    <span className="inline-block bg-secondary/15 text-secondary font-extrabold text-xs px-3 py-1 rounded-full mb-2 tracking-widest">{item.year}</span>
                    <h3 className="text-xl font-bold font-montserrat text-primary mb-2">{item.title}</h3>
                    <p className="text-neutral/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CHAIRMAN SECTION ── */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Award size={14} /> Section 02
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mb-3">Chairman's Message</h2>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Photo — large block */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="lg:col-span-2 relative">
              <div className="relative rounded-3xl overflow-hidden h-[480px] bg-white/10">
                <img src="/images/interswin.png" alt="Chairman" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold font-montserrat text-xl">Mr. [Chairman Name]</p>
                  <p className="text-secondary text-sm font-semibold">Chairman, Royal Challengers School</p>
                </div>
              </div>
            </motion.div>

            {/* Right: qualifications + message + achievements */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="lg:col-span-3 space-y-8">
              {/* Qualifications */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-secondary font-bold text-xs tracking-widest uppercase mb-4">Qualifications</p>
                <ul className="space-y-2">
                  {["M.Ed. in Educational Leadership", "B.Sc. in Physics (Gold Medalist)", "Certified School Administrator — CBSE", "25+ Years in Education Management"].map((q, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/70 text-sm">
                      <CheckCircle size={14} className="text-secondary flex-shrink-0" /> {q}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Message */}
              <div>
                <p className="text-secondary/30 text-7xl font-serif leading-none mb-2">"</p>
                <p className="text-white/80 text-base leading-relaxed -mt-6">
                  Education is not merely the transfer of knowledge — it is the transformation of character. At Royal Challengers School, we are committed to nurturing young minds with values, vision, and the courage to lead. Every child who walks through our doors carries the potential to change the world, and it is our privilege to help them discover that potential.
                </p>
                <p className="text-secondary font-bold mt-4 text-sm">— Mr. [Chairman Name], Chairman</p>
              </div>

              {/* Achievements */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-secondary font-bold text-xs tracking-widest uppercase mb-4">Achievements</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { stat: "25+", label: "Years of Leadership" },
                    { stat: "3×", label: "Best School Award" },
                    { stat: "4,200+", label: "Students Mentored" },
                    { stat: "100%", label: "Board Results" },
                  ].map((a, i) => (
                    <div key={i} className="text-center bg-white/5 rounded-xl p-4">
                      <p className="text-secondary font-bold font-montserrat text-2xl">{a.stat}</p>
                      <p className="text-white/50 text-xs mt-1">{a.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. PRINCIPAL SECTION ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Users size={14} /> Section 03
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Principal's Message</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden h-[420px] bg-tertiary group">
              <img src="/images/student2.jpg" alt="Principal" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-bold font-montserrat text-xl">Ms. [Principal Name]</p>
                <p className="text-secondary text-sm font-semibold">Principal, Royal Challengers School</p>
              </div>
            </motion.div>

            {/* Message */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-6">
              <p className="text-secondary/20 text-7xl font-serif leading-none">"</p>
              <p className="text-neutral/70 text-base leading-relaxed -mt-6">
                Every day at Royal Challengers School is an opportunity to inspire, to challenge, and to grow. Our dedicated faculty works tirelessly to create an environment where curiosity is celebrated, effort is rewarded, and every student feels seen and valued. We believe that academic excellence and personal integrity go hand in hand, and we strive to develop both in equal measure.
              </p>
              <p className="text-neutral/70 text-base leading-relaxed">
                Our school is more than a place of learning — it is a community. A community where students, teachers, and parents work together toward a shared vision of excellence. I am proud of every student who has passed through our halls and look forward to welcoming the next generation of Royal Challengers.
              </p>
              <p className="text-primary font-bold text-sm">— Ms. [Principal Name], Principal</p>

              <div className="flex flex-wrap gap-3 pt-2">
                {["M.Sc. Education", "15+ Years Experience", "CBSE Certified", "Child Psychology Expert"].map((tag, i) => (
                  <span key={i} className="bg-tertiary border border-neutral/10 text-neutral/60 text-xs font-semibold px-4 py-2 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. VISION & MISSION ── */}
      <section className="py-20 bg-tertiary">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs tracking-widest uppercase mb-3">
              <Target size={14} /> Section 04
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-3">Vision & Mission</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="bg-primary rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
              <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={28} className="text-secondary" />
              </div>
              <h3 className="text-2xl font-bold font-montserrat text-white mb-4">Our Vision</h3>
              <p className="text-white/70 leading-relaxed text-base">
                To be a globally recognised institution that empowers every student to become a confident, compassionate, and capable leader — equipped to thrive in a rapidly changing world while staying rooted in strong values.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="bg-white border border-neutral/10 rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-sm">
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />
              <div className="w-14 h-14 bg-secondary/15 rounded-2xl flex items-center justify-center mb-6">
                <Target size={28} className="text-secondary" />
              </div>
              <h3 className="text-2xl font-bold font-montserrat text-primary mb-4">Our Mission</h3>
              <ul className="space-y-3">
                {[
                  "Deliver holistic education that nurtures mind, body, and character",
                  "Foster a culture of curiosity, creativity, and critical thinking",
                  "Provide world-class infrastructure and technology-enabled learning",
                  "Build strong partnerships between school, family, and community",
                  "Prepare students for national and global competitive excellence",
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral/70 text-sm">
                    <ArrowRight size={14} className="text-secondary flex-shrink-0 mt-0.5" /> {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 5. CORE VALUES ── */}
      <section className="py-20 bg-[#F8F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
              WHAT WE STAND FOR
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-primary mb-4">Our Core Values</h2>
            <div className="w-12 h-1 bg-secondary rounded-full mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { icon: Shield, label: "Discipline", desc: "We build self-discipline and focus in every student to help them achieve their personal best.", color: "text-blue-600", bg: "bg-blue-50" },
              { icon: Star, label: "Excellence", desc: "We set high standards and support every student to achieve their personal best.", color: "text-amber-600", bg: "bg-amber-50" },
              { icon: Lightbulb, label: "Innovation", desc: "We embrace new teaching methods and technology to prepare students for tomorrow.", color: "text-violet-600", bg: "bg-violet-50" },
              { icon: CheckCircle, label: "Integrity", desc: "We uphold honesty and transparency in all our actions, building trust in our community.", color: "text-emerald-600", bg: "bg-emerald-50" },
              { icon: Heart, label: "Respect", desc: "We celebrate diversity and ensure every child feels seen, valued, and safe.", color: "text-rose-600", bg: "bg-rose-50" },
              { icon: Users, label: "Service", desc: "We instil a spirit of giving back and contributing meaningfully to society.", color: "text-sky-600", bg: "bg-sky-50" },
            ].map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                  className="flex flex-col items-center text-center group cursor-default">
                  <motion.div
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-16 h-16 rounded-2xl ${val.bg} flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all duration-300`}
                  >
                    <Icon size={32} className={val.color} />
                  </motion.div>
                  <h3 className="text-base font-bold font-montserrat text-primary mb-2 group-hover:text-secondary transition-colors duration-300">{val.label}</h3>
                  <p className="text-neutral/55 text-xs leading-relaxed">{val.desc}</p>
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
              Be Part of Our <span className="text-secondary">Legacy</span>
            </h2>
            <p className="text-white/60 mb-8 text-lg">Join thousands of students who have found their purpose at Royal Challengers School.</p>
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

"use client";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="bg-tertiary text-neutral overflow-hidden">
      {/* Hero Section / Banner */}
      <section className="relative bg-gradient-to-br from-[#001736] via-primary to-[#003B7A] text-white min-h-[90vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden pb-16 pt-8">
        {/* Subtle decorative background blur */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/40 rounded-full blur-[100px] mix-blend-screen"></div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-sm font-semibold tracking-widest mb-6">
            ESTABLISHED 1995
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-montserrat font-bold mb-6 tracking-tight leading-tight">
            Welcome to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-[#E5C17A]">
              Royal Challengers School
            </span>
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto font-inter text-tertiary/80 font-light px-4">
            Shaping minds, building futures, and inspiring excellence for a modern world.
          </p>
        </motion.div>

        {/* Stats Card — inline, not absolute */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative z-20 mt-16 w-11/12 max-w-5xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {[
            { label: "Our Legacy", value: "25+ Years" },
            { label: "Student Success", value: "99% Pass Rate" },
            { label: "Global Alumni", value: "10k+ Network" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center border-b md:border-b-0 md:border-r border-white/10 last:border-0 pb-4 md:pb-0">
              <p className="text-secondary font-bold text-3xl md:text-4xl mb-1">{stat.value}</p>
              <p className="text-tertiary/70 text-xs md:text-sm tracking-wider uppercase">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Welcome Message */}
      <section className="py-20 md:py-32 bg-tertiary relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-3xl translate-x-4 translate-y-4 -z-10"></div>
              <img
                src="/images/schoolcampus.avif"
                alt="Welcome to Royal Challengers School"
                className="relative z-10 rounded-3xl shadow-2xl object-cover w-full h-[400px] md:h-[550px]"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-montserrat leading-tight">
              A Tradition of <br /> Academic Excellence.
            </h3>
            <p className="text-neutral/80 text-lg leading-relaxed mb-8">
              At Royal Challengers School, we believe in nurturing every child’s potential through holistic
              education, innovative teaching, and a supportive environment. Our commitment is to
              empower students to excel academically and personally, preparing them for the challenges of tomorrow.
            </p>
            <button className="group flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors text-lg">
              Discover Our Story
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Highlights / Key Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary font-montserrat">
              Our Core Highlights
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Smart Classrooms", desc: "Interactive digital learning spaces tailored for modern, immersive education." },
              { title: "STEM Labs", desc: "State-of-the-art facilities for hands-on experiments and technological innovation." },
              { title: "Sports Complex", desc: "World-class arenas for athletics, swimming, and competitive team games." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative bg-white rounded-3xl p-10 border border-neutral/5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,40,85,0.08)] hover:-translate-y-2 transition-all duration-500 overflow-hidden group cursor-pointer"
              >
                <div className="absolute top-0 right-0 p-6 text-8xl md:text-9xl font-black text-neutral/5 group-hover:text-primary/5 transition-colors duration-500 select-none">
                  0{i + 1}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <div className="w-6 h-6 border-2 border-current rounded-sm rotate-45 transform group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4 relative z-10">{item.title}</h3>
                <p className="text-neutral/70 leading-relaxed relative z-10">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Open Banner */}
      <section className="relative py-24 bg-primary text-tertiary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 font-montserrat">
              Admissions Open <span className="text-secondary">2026</span>
            </h2>
            <p className="text-xl text-tertiary/80 mb-10 font-light">
              Secure a brilliant future for your child. Enroll now and become part of our legacy of excellence.
            </p>
            <button className="px-10 py-4 bg-secondary text-primary font-bold text-lg rounded-full shadow-[0_0_20px_rgba(197,160,89,0.4)] hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] transition-all duration-300 transform hover:-translate-y-1">
              Apply Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* Latest News & Events */}
      <section className="py-24 bg-tertiary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">Stay Updated</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-primary font-montserrat">
                News & Events
              </h3>
            </div>
            <button className="text-primary font-semibold hover:text-secondary transition-colors underline underline-offset-4 mb-2">
              View All News
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Annual Science Fair 2026", date: "May 10, 2026", img: "/images/sciencefair.png" },
              { title: "Annual Science Fair 2025", date: "May 11, 2026", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" },
              { title: "Annual Science Fair 2024", date: "May 12, 2026", img: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?q=80&w=2070&auto=format&fit=crop" },
            ].map((news, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="overflow-hidden h-64 relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-primary font-bold py-1.5 px-4 rounded-lg z-20 text-sm shadow-sm">
                    {news.date}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-1">
                    {news.title}
                  </h3>
                  <p className="text-neutral/70 text-sm leading-relaxed mb-6 line-clamp-3">
                    Join us for an exciting exhibition of innovative projects created by our brilliant students across all grades. A celebration of youth innovation and discovery.
                  </p>
                  <span className="text-sm font-bold text-primary group-hover:text-secondary flex items-center gap-2">
                    Read Article <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary font-montserrat">
              What Our Community Says
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "Sarah Johnson", role: "Alumni '18", msg: "The foundation I received here shaped my career and values. The teachers are truly invested in every student's success." },
              { name: "Michael Chang", role: "Parent", msg: "We've seen remarkable growth in our son's confidence and academic performance since he joined. The holistic approach is incredible." },
              { name: "Emily Rivera", role: "Current Student", msg: "The state-of-the-art facilities and supportive environment make learning exciting. I feel prepared for any challenge ahead." },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-tertiary/50 p-10 rounded-3xl relative border border-neutral/5 hover:border-secondary/20 transition-colors duration-300"
              >
                <div className="text-secondary/20 text-8xl font-serif absolute top-2 left-6 leading-none select-none">"</div>
                <div className="relative z-10 pt-4">
                  <p className="text-neutral/80 italic mb-8 leading-relaxed text-lg min-h-[100px]">
                    {t.msg}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-md">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg">{t.name}</h4>
                      <p className="text-secondary text-sm font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

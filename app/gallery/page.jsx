"use client";
import { motion } from "framer-motion";
import { Play, Camera, Star, ArrowUpRight } from "lucide-react";

const photos = [
  { id: 1, src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-2 md:row-span-1" },
  { id: 5, src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-2" },
  { id: 6, src: "https://images.unsplash.com/photo-1544531585-9847b68c8c86?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  { id: 7, src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-2 md:row-span-1" },
];

const videos = [
  { id: 1, title: "Annual Day 2023 Highlights", duration: "4:32", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "Science Fair Project Demos", duration: "2:15", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Sports Meet Championship", duration: "5:10", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop" },
];

export default function GalleryPage() {
  return (
    <main className="bg-[#050505] text-white min-h-screen overflow-hidden selection:bg-secondary selection:text-primary">
      {/* Immersive Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center pt-28 lg:pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1510531704581-5b2870972060?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/10 via-[#050505]/60 to-[#050505]" />
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-secondary/20"
          >
            <Camera className="text-secondary" size={32} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-black font-montserrat tracking-tighter"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-[#E5C17A]">Gallery</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-white/60 text-lg md:text-xl mt-6 max-w-2xl mx-auto font-light"
          >
            A visual journey through the vibrant life, achievements, and memorable moments at Royal Challengers School.
          </motion.p>
        </div>
      </section>

      {/* Photo Gallery - Asymmetric Masonry Grid */}
      <section className="py-16 px-6 md:px-12 max-w-[100rem] mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat">Photo Gallery</h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-secondary/50 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-6">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${photo.span}`}
            >
              <img 
                src={photo.src} 
                alt="Gallery" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md rounded-full p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <ArrowUpRight className="text-white" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Video Gallery - Cinematic Horizontal Scroll Concept */}
      <section className="py-16 bg-[#0A0A0A] border-y border-white/5">
        <div className="px-6 md:px-12 max-w-[100rem] mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block flex items-center gap-2">
                <Play size={16} fill="currentColor" /> Cinematic
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-montserrat">Video Gallery</h2>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Featured Video */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-2/3 relative rounded-[2rem] overflow-hidden group cursor-pointer aspect-video bg-neutral"
            >
              <img src={videos[0].img} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Video" />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Pulsing rings */}
                <span className="absolute w-24 h-24 rounded-full bg-white/10 animate-ping" />
                <span className="absolute w-16 h-16 rounded-full bg-white/15 animate-ping [animation-delay:0.3s]" />
                {/* Glass play button */}
                <div className="relative w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center pl-1 group-hover:bg-secondary group-hover:border-secondary transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                  <Play className="text-white group-hover:text-primary transition-colors duration-300" size={20} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{videos[0].title}</h3>
                <p className="text-secondary font-medium">{videos[0].duration}</p>
              </div>
            </motion.div>

            {/* Video List */}
            <div className="lg:w-1/3 flex flex-col gap-6">
              {videos.slice(1).map((video, i) => (
                <motion.div 
                  key={video.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-4 group cursor-pointer bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors border border-white/5"
                >
                  <div className="w-32 h-24 rounded-xl overflow-hidden relative shrink-0">
                    <img src={video.img} className="w-full h-full object-cover opacity-80" alt="Video" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Play className="text-white" size={16} fill="currentColor" />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-lg leading-tight mb-2 group-hover:text-secondary transition-colors">{video.title}</h4>
                    <p className="text-white/40 text-sm">{video.duration}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Highlights - Interactive Polaroids */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-[#050505] via-[#0f1a2e] to-[#050505]">
        {/* Glow blobs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[100rem] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 px-4 py-2 rounded-full mb-6 font-bold"
            >
              <Star size={16} fill="currentColor" /> Unforgettable Memories
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white">Event Highlights</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 relative">
            {[
              { img: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=600&auto=format&fit=crop", text: "Cultural Fest '24", rotate: "-rotate-6", y: "translate-y-4" },
              { img: "/images/graduation.png", text: "Graduation Ceremony", rotate: "rotate-3", y: "-translate-y-8" },
              { img: "/images/aluminimeet.png", text: "Alumni Meet", rotate: "-rotate-3", y: "translate-y-8" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className={`bg-white p-4 pb-12 rounded-xl shadow-2xl w-72 md:w-80 cursor-pointer transition-all duration-300 ${item.rotate} ${item.y}`}
              >
                <div className="w-full h-64 bg-neutral rounded-lg overflow-hidden mb-4">
                  <img src={item.img} alt="Highlight" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <p className="text-primary font-montserrat font-bold text-center text-xl">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

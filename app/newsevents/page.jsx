"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight, Bell, ArrowRight, X } from "lucide-react";

const announcements = [
  { id: 1, text: "Annual Sports Day has been rescheduled to November 15th.", isNew: true },
  { id: 2, text: "Term 1 Report Cards will be available online starting Friday.", isNew: true },
  { id: 3, text: "Parent-Teacher Meeting for Grades 9-12 on Saturday.", isNew: false },
  { id: 4, text: "Winter uniform mandate begins next Monday.", isNew: false },
];

const upcomingEvents = [
  {
    id: 1,
    title: "Science & Innovation Fair",
    date: "Oct 24",
    time: "09:00 AM",
    location: "Main Auditorium",
  },
  {
    id: 2,
    title: "Inter-School Debate Championship",
    date: "Oct 28",
    time: "10:30 AM",
    location: "Conference Hall",
  },
];

export default function NewsEventsPage() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-tertiary text-neutral overflow-hidden min-h-screen pb-24 relative">
      {/* Unique Hero - Ticker Style */}
      <div className="bg-primary text-secondary py-4 overflow-hidden border-b border-primary/10">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 font-bold tracking-widest uppercase text-sm"
        >
          {Array(10).fill("Stay Updated • Royal Challengers School News •").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold font-montserrat text-primary tracking-tight"
        >
          News & <span className="text-secondary">Events</span>
        </motion.h1>
      </div>

      {/* Bento Grid Layout */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(180px,_auto)]">
        
        {/* Latest News - Large Featured (Spans 2 cols, 2 rows) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 md:row-span-2 rounded-[2rem] relative overflow-hidden group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop" 
            alt="Latest News - Robotics" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001736]/90 via-[#001736]/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
            <span className="bg-secondary text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block shadow-lg">
              Featured News
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight font-montserrat group-hover:text-secondary transition-colors">
              Royal Challengers School Wins National Robotics Championship 2024
            </h2>
            <p className="text-white/80 line-clamp-2 md:line-clamp-3 text-lg mb-6 max-w-2xl">
              Our high school robotics team secured the first place at the national level, showcasing incredible innovation with their AI-driven sustainability bot.
            </p>
            <div className="flex items-center text-secondary font-bold gap-2 group-hover:gap-4 transition-all">
              Read Full Story <ArrowRight size={20} />
            </div>
          </div>
        </motion.div>

        {/* Announcements - Light Theme (Spans 1 col, 2 rows) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-1 md:row-span-2 bg-white rounded-[2rem] p-8 border border-neutral/5 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex flex-col relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex items-center justify-between mb-8 relative z-10">
            <h3 className="text-2xl font-bold font-montserrat text-primary flex items-center gap-3">
              <Bell className="text-secondary" /> Announcements
            </h3>
          </div>

          <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar relative z-10">
            {announcements.map((item) => (
              <div key={item.id} className="group cursor-pointer pb-6 border-b border-neutral/10 last:border-0 last:pb-0">
                <div className="flex items-start gap-4">
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${item.isNew ? 'bg-secondary animate-pulse' : 'bg-neutral/20'}`} />
                  <div>
                    <p className="text-neutral/80 group-hover:text-primary transition-colors leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Events - (Spans 2 cols, 1 row) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="md:col-span-2 bg-primary rounded-[2rem] p-8 flex flex-col justify-center border border-white/10"
        >
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-2xl font-bold font-montserrat text-white">Upcoming Events</h3>
            <span className="text-secondary text-sm font-bold uppercase tracking-wider cursor-pointer hover:underline">View All</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
                <div className="flex gap-5 items-center">
                  <div className="bg-secondary/10 text-secondary rounded-xl p-3 text-center min-w-[70px]">
                    <div className="text-xs font-bold uppercase">{event.date.split(' ')[0]}</div>
                    <div className="text-xl font-black">{event.date.split(' ')[1]}</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-2 line-clamp-1">{event.title}</h4>
                    <div className="flex items-center text-sm text-white/60 gap-4">
                      <span className="flex items-center gap-1"><Clock size={14} /> {event.time}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {event.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Event Calendar Module - (Spans 1 col, 1 row) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="md:col-span-1 bg-secondary rounded-[2rem] p-8 text-primary relative overflow-hidden flex flex-col justify-center items-center text-center group cursor-pointer"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <CalendarIcon size={48} strokeWidth={1.5} className="mb-4 group-hover:scale-110 transition-transform duration-500" />
          <h3 className="text-2xl font-black font-montserrat mb-2">Event Calendar</h3>
          <p className="text-primary/80 font-medium mb-6">Explore our full schedule for the academic year 2024-25.</p>
          
          <button className="bg-primary text-secondary px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-[#001736] transition-colors">
            Open Calendar <ChevronRight size={18} />
          </button>
        </motion.div>

      </div>

      {/* Popup Notification */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 bg-white p-6 rounded-2xl shadow-[0_20px_40px_rgb(0,40,85,0.15)] border border-neutral/5 max-w-sm"
          >
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-neutral/40 hover:text-primary transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex gap-4 items-start pr-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                <Bell className="text-secondary" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Reminder!</h4>
                <p className="text-neutral/70 text-sm leading-relaxed">
                  Don't forget to register for the upcoming Science & Innovation Fair. Limited spots available!
                </p>
                <button className="mt-3 text-sm font-bold text-secondary hover:text-primary transition-colors" onClick={() => setShowPopup(false)}>
                  Register Now &rarr;
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

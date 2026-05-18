"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/academics", label: "Academics" },
    { href: "/achievements", label: "Achievements" },
    { href: "/admissions", label: "Admissions" },
    { href: "/facilities", label: "Facilities" },
    { href: "/gallery", label: "Gallery" },
    { href: "/newsevents", label: "News & Events" },
    { href: "/studentlife", label: "Student Life" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 lg:top-9 left-0 right-0 z-40 bg-secondary text-neutral px-6 py-4 flex items-center justify-between shadow-md">
      {/* Left: Logo / School Name */}
      <Link href="/" className="flex items-center gap-2 group cursor-pointer z-50">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary group-hover:bg-tertiary group-hover:text-primary transition-colors duration-300 shadow-inner">
          <GraduationCap size={24} strokeWidth={2.5} />
        </div>
        <span className="font-montserrat font-bold text-primary text-lg sm:text-xl tracking-tight group-hover:text-tertiary transition-colors duration-300">
          Royal Challengers School
        </span>
      </Link>

      {/* Center: Navigation Links (Desktop) */}
      <div className="hidden lg:flex gap-6 font-montserrat font-semibold">
        {links.map((link, i) => {
          const isActive = pathname === link.href;
          return (
            <motion.div
              key={i}
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link 
                href={link.href}
                className={`transition-colors duration-300 ${isActive ? "text-primary" : "text-neutral hover:text-primary"}`}
              >
                {link.label}
              </Link>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Right: Apply Now Button (Desktop) */}
      <div className="hidden lg:block">
        <Link
          href="/admissions"
          className="px-5 py-2 bg-primary text-tertiary rounded-lg font-bold shadow-md hover:bg-neutral hover:text-secondary transition-all"
        >
          Apply Now
        </Link>
      </div>

      {/* Hamburger Toggle (Mobile & Tablet) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="block lg:hidden z-50 p-2 text-primary hover:text-tertiary transition-colors focus:outline-none"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-40 bg-secondary/98 backdrop-blur-xl flex flex-col justify-center items-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-5 font-montserrat font-bold text-xl py-20 overflow-y-auto max-h-screen w-full px-6 text-center">
              {links.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setIsOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`text-xl sm:text-2xl transition-colors duration-300 ${
                        isActive ? "text-primary border-b-2 border-primary pb-1 font-extrabold" : "text-neutral hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.04 }}
                className="mt-4"
                onClick={() => setIsOpen(false)}
              >
                <Link
                  href="/admissions"
                  className="px-8 py-3 bg-primary text-tertiary rounded-xl font-extrabold shadow-lg hover:bg-neutral hover:text-secondary transition-all block text-center text-lg"
                >
                  Apply Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

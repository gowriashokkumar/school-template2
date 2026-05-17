"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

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
    <nav className="fixed top-9 left-0 right-0 z-40 bg-secondary text-neutral px-6 py-4 flex items-center justify-between shadow-md">
      {/* Left: Logo / School Name */}
      <Link href="/" className="flex items-center gap-2 group cursor-pointer">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary group-hover:bg-tertiary group-hover:text-primary transition-colors duration-300 shadow-inner">
          <GraduationCap size={24} strokeWidth={2.5} />
        </div>
        <span className="font-montserrat font-bold text-primary text-xl tracking-tight group-hover:text-tertiary transition-colors duration-300">
          Royal Challengers School
        </span>
      </Link>

      {/* Center: Navigation Links */}
      <div className="flex gap-6 font-montserrat font-semibold">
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

      {/* Right: Apply Now Button */}
      <div>
        <Link
          href="/admissions"
          className="px-5 py-2 bg-primary text-tertiary rounded-lg font-bold shadow-md hover:bg-neutral hover:text-secondary transition"
        >
          Apply Now
        </Link>
      </div>
    </nav>
  );
}

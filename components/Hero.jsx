"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-primary text-tertiary h-[80vh] flex flex-col justify-center items-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-montserrat font-bold"
      >
        Welcome to Royal Challengers School
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-lg font-nunito"
      >
        Shaping Minds, Building Futures
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.1 }}
        className="mt-6 px-6 py-3 bg-secondary text-neutral font-bold rounded-lg shadow-lg"
      >
        Admission Open
      </motion.button>
    </section>
  );
}

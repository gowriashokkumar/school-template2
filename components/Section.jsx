"use client";
import { motion } from "framer-motion";

export default function Section({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="p-10"
    >
      <h2 className="text-3xl font-bold text-primary mb-4">{title}</h2>
      <div className="text-neutral">{children}</div>
    </motion.section>
  );
}

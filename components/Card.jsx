"use client";
import { motion } from "framer-motion";

export default function Card({ title, description, image }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-tertiary shadow-lg rounded-lg overflow-hidden"
    >
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-neutral">{description}</p>
      </div>
    </motion.div>
  );
}

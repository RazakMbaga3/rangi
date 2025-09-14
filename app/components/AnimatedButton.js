"use client";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

export default function AnimatedButton({ children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-4 py-2 rounded bg-primary text-base text-white font-bold shadow hover:bg-primary/90 transition-colors"
      {...props}
    >
      {children}
      <ArrowRightIcon className="w-5 h-5" />
    </motion.button>
  );
}

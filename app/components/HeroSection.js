"use client";
import { motion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[80vh] py-16 px-4 bg-base"
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl sm:text-6xl font-extrabold text-header text-center mb-6"
      >
        Design Your Success Story
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="text-lg sm:text-2xl text-gray-700 text-center max-w-2xl mb-10"
      >
        We help brands grow with bold visuals and memorable experiences. Let’s turn your ideas into impact.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
      >
        <AnimatedButton>
          View Portfolio
        </AnimatedButton>
      </motion.div>
    </motion.div>
  );
}

'use client';

import { motion } from "framer-motion";

export default function AboutContent() {
  return (
    <section className="w-full min-h-[70vh] flex flex-col items-center justify-center py-10 px-4 sm:py-16 sm:px-6">
      <div className="max-w-3xl w-full flex flex-col gap-8 items-center">
        <h1 className="heading-creative text-4xl sm:text-5xl font-extrabold mb-4 text-center">
          <span className="text-gradient animate-gradient">About Us</span>
        </h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xl text-gray-700 leading-relaxed text-center glass-effect p-6 rounded-xl hover-lift"
        >
          At Rangi, we're more than a digital agency — we're your brand's creative partner.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect p-8 rounded-xl hover-lift"
        >
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            Based in Tanzania, we specialize in solving real business challenges through smart, innovative, and stunning digital solutions. Whether you're a startup building your first brand or an established company ready to elevate your digital presence, we craft tailored strategies to meet your goals — and exceed them.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

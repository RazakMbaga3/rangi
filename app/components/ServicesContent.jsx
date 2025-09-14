'use client';

import { motion } from "framer-motion";

export default function ServicesContent() {
  const services = [
    {
      title: "Brand Design",
      description: "Creating distinctive visual identities that resonate with your audience and stand out in the market.",
    },
    {
      title: "Web Development",
      description: "Building modern, responsive websites that deliver exceptional user experiences and drive results.",
    },
    {
      title: "Digital Marketing",
      description: "Strategic digital marketing solutions to grow your brand's online presence and reach.",
    },
    {
      title: "UI/UX Design",
      description: "User-centered design solutions that create intuitive and engaging digital experiences.",
    },
  ];

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="heading-creative text-4xl sm:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient animate-gradient">Our Services</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="glass-effect p-6 rounded-xl hover-lift"
            >
              <h2 className="text-xl font-bold mb-4 text-gradient">{service.title}</h2>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

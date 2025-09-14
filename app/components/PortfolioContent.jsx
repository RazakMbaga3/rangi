'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function PortfolioContent() {
  const projects = [
    {
      name: "American Beauty Studio",
      description: "Luxury, elegance, and modern sophistication. Gold & black. Initials A, B, S form a gas fume shape and three stars for luxury, excellence, transformation.",
      image: "/portfolio/American Beauty.png",
      pdf: "/portfolio/American Beauty.pdf"
    },
    {
      name: "Geoma Products",
      description: "Quality, authenticity, and natural goodness. Peanut butter and hardcones. Logo with leaves and swirl for taste. Green, cream, brown colors.",
      image: "/portfolio/geoma.png",
      pdf: "/portfolio/Geoma Branding.pdf"
    },
    {
      name: "MARO Fertilizers",
      description: "Agricultural innovation for East Africa. Sustainable fertilizer solutions for smallholder and medium-scale farmers.",
      image: "/portfolio/maro.png",
      pdf: "/portfolio/MARO COMPANY.pdf"
    },
    {
      name: "Phone Pulse",
      description: "Brand design fusing phone shape with pulse rhythm. Energy, digital focus, reliability. Black, blue, white.",
      image: "/portfolio/phonepulse.png",
      pdf: "/portfolio/PhonePulseBr.pdf"
    },
    {
      name: "Smart Planet TZ",
      description: "Monogram logo S and P. Connection, innovation, flow. Orbit element. Orange and deep navy.",
      image: "/portfolio/SmartPlanet.png",
      pdf: "/portfolio/SmartPlanetL.pdf"
    },
    {
      name: "Times Horizon Ltd",
      description: "Branding for Times Horizon Ltd. Logo applications and color palettes.",
      image: "/portfolio/TimesHorizon.png",
      pdf: "/portfolio/timeshorizon.pdf"
    }
  ];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="heading-creative text-4xl sm:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient animate-gradient">Our Portfolio</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-xl overflow-hidden hover-lift"
            >
              <div className="relative h-48">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold mb-3 text-gradient animate-gradient">{project.name}</h2>
                <p className="text-gray-600 mb-4">{project.description}</p>
                {project.pdf && (
                  <a
                    href={project.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="creative-border inline-block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-creative"
                  >
                    View Project ↗
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from "framer-motion";

export default function TestimonialContent() {
  const testimonials = [
    {
      text: "Rangi helped us reimagine our brand. The team was creative, responsive, and truly cared about our success.",
      author: "Sarah Johnson",
      role: "CEO, American Beauty Studio"
    },
    {
      text: "Working with Rangi was easy and inspiring. They understood our goals and delivered designs that wowed our users.",
      author: "Michael Chen",
      role: "Marketing Director, Geoma Products"
    },
    {
      text: "The team at Rangi is fantastic! They delivered beyond our expectations and were a pleasure to work with.",
      author: "David Mkwawa",
      role: "Founder, MARO Fertilizers"
    },
  ];

  return (
    <section className="py-12">
      <h1 className="heading-creative text-4xl sm:text-5xl font-extrabold mb-12 text-center">
        <span className="text-gradient animate-gradient">Client Testimonials</span>
      </h1>
      <div className="max-w-4xl mx-auto grid gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.author}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="glass-effect p-8 rounded-xl hover-lift"
          >
            <p className="text-lg text-gray-700 mb-4">"{testimonial.text}"</p>
            <div>
              <p className="font-semibold text-gradient">{testimonial.author}</p>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

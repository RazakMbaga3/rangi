'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export function HomeContent() {
  return (
    <div className="relative pt-8 pb-20 sm:pt-16 lg:pt-24">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <motion.div 
            className="sm:text-center md:mx-auto lg:col-span-6 lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gradient">Creative Design</span>
              <span className="block">That Inspires</span>
            </h1>
            <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              We craft exceptional digital experiences that transform brands and captivate audiences. Your vision, our expertise.
            </p>
            <div className="mt-8 sm:mt-12">
              <Link href="/contact" className="creative-border inline-flex items-center px-6 py-3 text-base font-medium rounded-lg transition-all duration-300 hover:shadow-creative">
                Start Your Project
                <motion.svg 
                  whileHover={{ x: 5 }}
                  className="ml-2 -mr-1 w-5 h-5" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative mt-12 sm:mt-16 lg:col-span-6 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 lg:max-w-none lg:px-0">
              <div className="relative overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="/hero-image.jpg"
                  alt="Creative design work"
                  width={600}
                  height={400}
                  className="w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Section */}
      <motion.section 
        className="mt-24"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Featured Services
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Elevate your brand with our comprehensive design solutions
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Brand Identity',
                description: 'Create a unique and memorable brand identity that resonates with your audience.',
                icon: '🎨'
              },
              {
                title: 'Web Design',
                description: 'Build stunning, responsive websites that deliver exceptional user experiences.',
                icon: '💻'
              },
              {
                title: 'Digital Marketing',
                description: 'Reach and engage your target audience through strategic digital marketing.',
                icon: '📱'
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                className="relative rounded-2xl bg-white p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 * (index + 1) }}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                <p className="mt-2 text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}

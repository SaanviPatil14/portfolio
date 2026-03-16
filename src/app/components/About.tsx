import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-6 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-700">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              I am a Frontend and Full Stack Web Developer focused on building responsive, user friendly web applications with React, Next.js, and the MERN stack. I enjoy working across the stack, from creating clean, intuitive interfaces to developing APIs and managing databases, and I pay close attention to performance, maintainability, and user experience. Through my projects, I have built features like authentication systems, API integrations, and dynamic data driven interfaces, and I am always looking to improve my skills while contributing to real world, production ready applications.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

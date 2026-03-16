import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "./ui/button";

export function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const handleDownload = () => {
    // In a real implementation, this would link to an actual PDF file
    console.log("Downloading resume...");
    alert("Resume download would start here. Please replace with actual PDF link.");
  };

  return (
    <section id="resume" className="py-20 px-6 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Resume
          </h2>
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 border border-gray-700">
            <FileText className="w-20 h-20 mx-auto mb-6 text-blue-400" />
            <p className="text-gray-300 text-lg mb-8">
              Download my resume to see my complete work history, education, and technical skills.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6"
                onClick={handleDownload}
              >
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </div>

            <div className="text-sm text-gray-500 space-y-1">
              <p>Includes: React • Next.js • MERN Stack • REST APIs • Full-Stack Development</p>
              <p>Updated: February 2026</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

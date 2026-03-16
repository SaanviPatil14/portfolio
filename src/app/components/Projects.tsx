import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";

interface Project {
  id: number;
  name: string;
  description: string;
  techStack: string[];
  features: string[];
  problem: string;
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Wevolve",
    description: "AI-powered job matching and recruitment platform for developers and recruiters.",
    techStack: ["React (Vite)", "TypeScript", "Tailwind CSS", "Python (FastAPI)", "Firebase"],
    features: [
      "AI-powered job–candidate matching based on skills, experience, and role requirements",
      "Skill gap analysis to identify missing competencies and recommend improvements",
      "Recruiter dashboard to manage job postings, applicants, and hiring workflows",
      "Candidate portal with personalized job recommendations and application tracking",
    ],
    problem: "Designed to simplify and modernize the hiring process by unifying job matching, skill analysis, and recruitment workflows into one AI-powered platform.",
    liveUrl: "#",
    githubUrl: "https://github.com/SaanviPatil14/-wevolve-ps1-3-4-5-8-SanskarKothari"
  },
  {
    id: 2,
    name: "SmartMess",
    description: "Demand driven mess management system to reduce food wastage and ensure fair billing.",
    techStack: ["Flutter", "Firebase", "MongoDB", "Tailwind CSS"],
    features: [
      "SmartMess is a demand driven mess management platform that makes campus dining fair and efficient.",
      "Students pre select meals in advance and are billed only for what they actually consume.",
      "QR based verification ensures transparent tracking, supported by dashboards for both students and admins.",
      "Better demand planning leads to reduced food wastage and smarter resource management."
    ],
    problem: "Designed to solve unfair fixed mess billing and food wastage in college hostels through a demand-driven, transparent meal management system.",
    liveUrl: "https://smartmess-2f85c.web.app/",
    githubUrl: "https://github.com/SaanviPatil14/SmartMess"
  },
  {
    id: 3,
    name: "VoteSecure App",
    description: "Real-time voting application with secure authentication and real-time results.",
    techStack: ["React", "Tailwind CSS", "MERN Stack"],
    features: [
      "Secure user authentication with role-based access control",
      "Real-time voting and results display",
      "Voting analytics dashboard with interactive charts",
      "Responsive UI optimized for mobile and desktop"
    ],
    problem: "Provides users with a secure and efficient platform for real-time voting and results tracking.",
    liveUrl: "#",
    githubUrl: "https://github.com/SaanviPatil14/election"
  },
  {
    id: 4,
    name: "HectoClash",
    description: "Content management system for creatives to showcase their work without coding.",
    techStack: ["React", "Tailwind CSS", "Firebase"],
    features: [
      "Dynamic portfolio creation with customizable templates",
      "Image upload and optimization with CDN integration",
      "SEO-friendly pages with meta tag customization",
      "Admin panel for content editing and analytics"
    ],
    problem: "Empowers non-technical users to build and manage professional portfolios with ease.",
    liveUrl: "https://hackfest2025-project.vercel.app/",
    githubUrl: "https://github.com/SaanviPatil14/Hackfest2025-Project"
  }
];

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all overflow-hidden"
    >
      <div className="p-6">
        <h3 className="text-2xl text-white mb-2">{project.name}</h3>
        <p className="text-gray-400 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-sm border border-blue-500/30"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mb-4">
          <Button
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => window.open(project.liveUrl, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Live Demo
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="border-gray-700 hover:bg-gray-700 text-black"
            onClick={() => window.open(project.githubUrl, '_blank')}
          >
            <Github className="w-4 h-4 mr-2" />
            Source Code
          </Button>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              View Details
            </>
          )}
        </button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-gray-700 space-y-4"
          >
            <div>
              <h4 className="text-white mb-2">Problem Solved</h4>
              <p className="text-gray-400 text-sm">{project.problem}</p>
            </div>
            <div>
              <h4 className="text-white mb-2">Key Features</h4>
              <ul className="space-y-1">
                {project.features.map((feature, index) => (
                  <li key={index} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="projects" className="py-20 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </h2>
          <p className="text-gray-400 text-center mb-12">
            Real-world applications demonstrating full-stack development skills
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

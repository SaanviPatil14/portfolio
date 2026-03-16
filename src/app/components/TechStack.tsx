import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Server, Layers, Terminal } from "lucide-react";

interface SkillGroupProps {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  delay: number;
}

function SkillGroup({ title, icon, skills, delay }: SkillGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="text-blue-400">{icon}</div>
        <h3 className="text-xl text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-lg text-sm hover:bg-blue-600/20 hover:text-blue-400 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const primarySkills = [
    {
      title: "Frontend",
      icon: <Code2 className="w-6 h-6" />,
      skills: ["React", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
      delay: 0.1,
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6" />,
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      delay: 0.2,
    },
    {
    title: "Other Programming Knowledge",
    icon: <Terminal className="w-6 h-6" />,
    skills: ["Python", "C (basic)", "MATLAB (basic)"],
    delay: 0.3,
    },
  ];

  return (
    <section id="tech-stack" className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <p className="text-gray-400 text-center mb-12">Core technologies I use to build modern web applications</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {primarySkills.map((skillGroup) => (
            <SkillGroup key={skillGroup.title} {...skillGroup} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Users, Calendar, Award } from "lucide-react";

interface LeadershipItem {
  organization: string;
  role: string;
  description: string;
  skills: string[];
  icon: React.ReactNode;
}

const leadershipExperiences: LeadershipItem[] = [
  {
    organization: "University Tech Conference 2024",
    role: "Lead Organizer",
    description: "Coordinated a 200+ attendee tech conference, managing logistics, speaker schedules, and volunteer teams.",
    skills: ["Project Management", "Team Coordination", "Communication"],
    icon: <Calendar className="w-5 h-5" />
  },
  {
    organization: "Developer Student Club",
    role: "Technical Lead",
    description: "Led weekly workshops on web development, mentored 30+ students, and organized hackathons.",
    skills: ["Mentorship", "Public Speaking", "Technical Leadership"],
    icon: <Users className="w-5 h-5" />
  },
  {
    organization: "Open Source Contribution Drive",
    role: "Community Manager",
    description: "Managed community engagement for open-source projects, onboarded new contributors, and facilitated collaboration.",
    skills: ["Community Building", "Documentation", "Collaboration"],
    icon: <Award className="w-5 h-5" />
  }
];

export function Leadership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="leadership" className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Leadership & Team Experience
          </h2>
          <p className="text-gray-400 text-center mb-12">
            Demonstrating collaboration, communication, and organizational skills
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipExperiences.map((experience, index) => (
            <motion.div
              key={experience.organization}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-purple-400">{experience.icon}</div>
                <h3 className="text-lg text-white">{experience.role}</h3>
              </div>
              <p className="text-blue-400 text-sm mb-3">{experience.organization}</p>
              <p className="text-gray-400 text-sm mb-4">{experience.description}</p>
              <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-purple-600/20 text-purple-400 rounded text-xs border border-purple-500/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

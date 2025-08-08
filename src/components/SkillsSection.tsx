import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface SkillProps {
  name: string;
  percentage: number;
  icon: string;
  description: string;
}

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  const skills: SkillProps[] = [
    {
      name: "JAVA",
      percentage: 75,
      icon: "♨",
      description: "programming using java.",
    },
    {
      name: "PYTHON",
      percentage: 75,
      icon: "🐍",
      description: "Programming, data analysis, and machine learning projects.",
    },
    {
      name: "C",
      percentage: 95,
      icon: "🇨",
      description: "Strong foundation in procedural programming and algorithms.",
    },
    {
      name: "DSA",
      percentage: 80,
      icon: "🧮",
      description: "Data structures and algorithms for efficient problem-solving.",
    },
    {
      name: "OS",
      percentage: 85,
      icon: "🖥️",
      description: "Understanding of operating system concepts and design.",
    },
    {
      name: "Machine Learning",
      percentage: 75,
      icon: "🤖",
      description: "Building predictive models and data-driven solutions.",
    },
    {
      name: "DBMS",
      percentage: 90,
      icon: "💾",
      description: "Database management.",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    const section = document.getElementById("skills-section");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section
      id="skills-section"
      className="py-16 md:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-blue-400" style={{ fontFamily: 'Libertinus Sans, Arial, Helvetica, sans-serif', fontWeight: 700 }}>
              Skills
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expertise across multiple domains with a focus on creating
            exceptional digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              isVisible={isVisible}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCardProps {
  skill: SkillProps;
  isVisible: boolean;
  delay: number;
}

const SkillCard = ({ skill, isVisible, delay }: SkillCardProps) => {
  return (
    <motion.div
      className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + delay }}
      whileHover={{ y: -5 }}
    >
      {/* Icon */}
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {skill.icon}
      </div>

      {/* Skill Name */}
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
        {skill.name}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mb-4 group-hover:text-gray-300 transition-colors">
        {skill.description}
      </p>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Proficiency</span>
          <span className="text-sm font-bold text-white">
            {skill.percentage}%
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-red-500 to-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={
              isVisible ? { width: `${skill.percentage}%` } : { width: 0 }
            }
            transition={{
              duration: 1.5,
              delay: 0.5 + delay,
              ease: "easeOut",
            }}
          />
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

export default SkillsSection;

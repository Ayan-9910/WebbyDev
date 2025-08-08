import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title?: string;
  description?: string;
  image?: string;
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  category?: string;
}

const ProjectCard = ({
  title = "Amazing Web App",
  description = "A stunning web application built with modern technologies and superhero-inspired design patterns.",
  image = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  technologies = ["React", "TypeScript", "Tailwind CSS"],
  liveUrl = "https://example.com",
  githubUrl = "https://github.com",
  category = "Web Development",
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleLiveDemo = () => {
    if (liveUrl) {
      window.open(liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleGithubView = () => {
    if (githubUrl) {
      window.open(githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card
        className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {category}
          </span>
        </div>

        {/* Project Image */}
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Hover Overlay with Actions */}
          <div
            className={`absolute inset-0 flex items-center justify-center space-x-3 transition-all duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            <Button
              onClick={handleLiveDemo}
              size="sm"
              className="bg-red-600 hover:bg-red-700 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              onClick={handleGithubView}
              size="sm"
              variant="outline"
              className="border-white text-black hover:bg-white hover:text-gray-900 rounded-full p-3 transition-all duration-300 hover:scale-110"
            >
              <Github className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 mb-4 line-clamp-3">{description}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded text-sm border border-blue-600/30"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={handleLiveDemo}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white transition-all duration-300 hover:scale-105"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Button>
            <Button
              onClick={handleGithubView}
              variant="outline"
              className="border-gray-600 text-black-300 hover:bg-gray-700 hover:text-white transition-all duration-300"
            >
              <Github className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;

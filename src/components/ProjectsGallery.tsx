import React, { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectCard from "./ProjectCard";

const ProjectsGallery = () => {
  const [activeTab, setActiveTab] = useState("all");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with real-time inventory management, secure payments, and admin dashboard.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "web",
      liveUrl: "https://ecommerce-demo.com",
      githubUrl: "https://github.com/user/ecommerce",
    },
    {
      id: 2,
      title: "TODO APP",
      description:
        "A collaborative task management application with real-time updates, team collaboration, and progress tracking.",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
      technologies: ["React", "JavaScript",],
      category: "web",
      liveUrl: "https://ayantodoappp.netlify.app/",
      githubUrl: "https://github.com/Ayan-9910/Todo-App",
    },
    {
      id: 3,
      title: "Movie Revenue Prediction",
      description:
        "A machine learning project using Python.",
      image:
        "https://media.geeksforgeeks.org/wp-content/uploads/20210629203724/MachineLearningwithPythonmin.png",
      technologies: ["NumPy", "Pandas", "KNN"],
      category: "machine-learning",
      liveUrl: "https://fitness-tracker-demo.com",
      githubUrl: "https://github.com/Ayan-9910/Movie-Revenue-Prediction",
    },
    {
      id: 4,
      title: "Brand Identity Design",
      description:
        "Complete brand identity package including logo design, color palette, typography, and brand guidelines.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      technologies: ["Adobe Illustrator", "Figma", "Photoshop"],
      category: "design",
      liveUrl: "https://behance.net/project",
      githubUrl: "https://dribbble.com/shots",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "machine-learning", label: "Machine Learning" },
    { id: "design", label: "Design" },
    
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-blue-400">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore my portfolio of web applications, mobile apps, and design
            projects. Each project showcases different technologies and creative
            solutions.
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
              <TabsList className="flex w-max min-w-full max-w-2xl mx-auto bg-gray-800/50 border border-gray-700 mb-12 gap-2 px-2">
                {categories.map((category) => {
                  const count =
                    category.id === "all"
                      ? projects.length
                      : projects.filter((p) => p.category === category.id)
                          .length;
                  return (
                    <TabsTrigger
                      key={category.id}
                      value={category.id}
                      className="data-[state=active]:bg-red-600 data-[state=active]:text-white text-gray-400 hover:text-white transition-all duration-300 min-w-[120px] flex-1"
                    >
                      <span className="hidden sm:inline">
                        {category.label}
                      </span>
                      <span className="sm:hidden">
                        {category.label.split(" ")[0]}
                      </span>
                      <span className="ml-2 bg-gray-700 text-xs px-2 py-1 rounded-full">
                        {count}
                      </span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>
          </motion.div>

          {/* Tabs Content (One per category) */}
          {categories.map((category) => {
            const filteredProjects =
              category.id === "all"
                ? projects
                : projects.filter((project) => project.category === category.id);

            return (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <ProjectCard
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        technologies={project.technologies}
                        liveUrl={project.liveUrl}
                        githubUrl={project.githubUrl}
                        category={
                          project.category === "web"
                            ? "Web Development"
                            : project.category === "mobile"
                            ? "Mobile App"
                            : project.category === "design"
                            ? "Design"
                            : "Machine Learning"
                        }
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6">Interested in working together?</p>
          <motion.button
            onClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-700 hover:to-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Create Something Amazing
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsGallery;

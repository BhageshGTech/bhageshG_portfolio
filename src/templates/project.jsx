import React from "react"
import { useState } from "react"
import bhagesh from "../assets/bhagesh.png.jpeg";
import '../templates/project.css'
function Projects(){

    const projects = [
  {
    title: "Landing Page",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800",
    description: "A modern, responsive landing page with a clean UI.",
    tech: "HTML • CSS • JavaScript",
    link: "#",
  },
  {
    title: "Portfolio Website",
    category: "Personal Portfolio",
    image:
      "https://images.unsplash.com/photo- portfolio-placeholder",
    description: "A personal portfolio to showcase skills and projects.",
    tech: "React • CSS • Bootstrap",
    link: "#",
  },
  {
    title: "E-commerce Website",
    category: "Online Shopping",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    description: "An online store with product cards and shopping features.",
    tech: "React • JavaScript • CSS",
    link: "#",
  },
  {
    title: "LIMS Website",
    category: "Laboratory Management",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800",
    description: "A laboratory information management system dashboard.",
    tech: "React • Bootstrap • REST API",
    link: "#",
  },
  {
    title: "To-Do App",
    category: "Productivity",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800",
    description: "A task manager to organize daily activities and tasks.",
    tech: "React • JavaScript • CSS",
    link: "#",
  },
];
    return(
        <div className="container-fluid">
           <section className="projects-section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span>MY WORK</span>
          <h2>Featured Projects</h2>
          <p>
            Some projects I've designed and developed.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={project.title}
            >
              <div className="project-card">
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="project-number">
                    0{index + 1}
                  </span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.tech}
                  </div>

                  <a
                    href={project.link}
                    className="project-link"
                    aria-label={`View ${project.title}`}
                  >
                    View Project <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 
        </div>
    )
}
export default Projects;
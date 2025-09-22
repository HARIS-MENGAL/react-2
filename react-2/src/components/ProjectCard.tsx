import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProjectCard.css';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  githubLink: string;
  liveLink: string;
  route: string;
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="project-card">
      <div className="card-image">
        <img src={project.image} alt={project.title} />
        <div className="image-placeholder">{project.title.charAt(0)}</div>
      </div>
      
      <div className="card-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        
        <div className="card-links">
          <a 
            href={project.githubLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
          >
            GitHub
          </a>
          <Link to={project.route} className="live-link">
            Live Preview
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

import React from 'react';
import ProjectCard from '../components/ProjectCard';
import '../styles/Home.css';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  githubLink: string;
  liveLink: string;
  route: string;
}

const Home: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Todo App',
      description: 'A simple todo application with add, delete, and mark complete functionality.',
      image: '../assets/Todo.png',
      githubLink: 'https://github.com/HARIS-MENGAL/react-2',
      liveLink: '/todo',
      route: '/todo'
    },
    {
      id: 2,
      title: 'Quiz App',
      description: 'Interactive quiz application with multiple categories and score tracking.',
      image: '../assets/Quiz.png',
      githubLink: 'https://github.com/HARIS-MENGAL/react-2',
      liveLink: '/quiz',
      route: '/quiz'
    },
    {
      id: 3,
      title: 'Multi-Step Form',
      description: 'A form with multiple steps, progress indicator, and validation.',
      image: '/images/form-preview.jpg',
      githubLink: 'https://github.com/HARIS-MENGAL/react-2',
      liveLink: '/form',
      route: '/form'
    }
  ];

  return (
    <div className="home">
      <header className="home-header">
        <h1>Toy Projects Portfolio</h1>
        <p>Showcasing my React learning journey</p>
      </header>
      
      <div className="projects-grid">
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Home;

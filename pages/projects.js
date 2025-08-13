import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>My Projects</h2>
      <ProjectCard
        title="Todo App"
        image="/project1.png"
        description="A simple task manager built with React and local storage."
      />
    </div>
  );
}

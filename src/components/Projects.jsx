import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="
py-24
bg-slate-50
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
"
      >
        <div
          className="
text-center
mb-16
"
        >
          <p
            className="
text-blue-600
font-medium
mb-3
"
          >
            Projects
          </p>

          <h2
            className="
text-3xl
md:text-4xl
font-bold
mb-4
text-slate-900
"
          >
            Featured Projects
          </h2>

          <p
            className="
text-slate-500
max-w-2xl
mx-auto
leading-8
"
          >
            Projects I've built while learning and improving my frontend
            development skills.
          </p>
        </div>

        <div
          className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

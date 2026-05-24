import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  return (
    <div
      className="
bg-white
rounded-2xl
overflow-hidden
shadow-sm
hover:shadow-xl
transition-all
duration-300
hover:-translate-y-2
"
    >
      <img
        src={project.image}
        alt={project.title}
        className="
w-full
h-52
object-cover
"
      />

      <div className="p-6">
        <h3
          className="
text-xl
font-bold
text-slate-800
mb-3
"
        >
          {project.title}
        </h3>

        <p
          className="
text-slate-500
leading-7
mb-4
"
        >
          {project.description}
        </p>

        {/* Tech stack */}

        <div
          className="
flex
flex-wrap
gap-2
mb-6
"
        >
          {project.tech.map((item, index) => (
            <span
              key={index}
              className="
px-3
py-1
bg-slate-100
rounded-full
text-sm
text-slate-600
"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}

        <div
          className="
flex
gap-4
"
        >
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="
flex
items-center
gap-2
text-slate-700
hover:text-blue-600
transition
"
          >
            <FaGithub />
            Github
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="
flex
items-center
gap-2
text-slate-700
hover:text-blue-600
transition
"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

import { skills } from "../data/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="
py-24
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
"
      >
        {/* Heading */}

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
            Skills
          </p>

          <h2
            className="
text-3xl
md:text-4xl
font-bold
text-slate-900
mb-4
"
          >
            Technologies & Tools
          </h2>

          <p
            className="
text-slate-500
max-w-2xl
mx-auto
leading-8
"
          >
            Technologies and tools I use for building responsive and
            user-focused applications.
          </p>
        </div>

        {/* Cards */}

        <div
          className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
"
        >
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="
bg-white
rounded-2xl
shadow-sm
p-8
hover:shadow-xl
transition-all
duration-300
border
border-slate-100
"
            >
              <h3
                className="
text-xl
font-bold
mb-6
text-slate-800
"
              >
                {skill.category}
              </h3>

              <div
                className="
space-y-5
"
              >
                {skill.items.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="
flex
items-center
gap-4
"
                    >
                      <div
                        className="
text-2xl
text-blue-600
"
                      >
                        <Icon />
                      </div>

                      <span
                        className="
text-slate-600
font-medium
"
                      >
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

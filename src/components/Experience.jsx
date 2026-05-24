import { timeline } from "../data/timeline";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="
py-24
"
    >
      <div
        className="
max-w-5xl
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
            Journey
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
            Education & Experience
          </h2>

          <p
            className="
text-slate-500
max-w-2xl
mx-auto
leading-8
"
          >
            A timeline of my learning journey and professional growth.
          </p>
        </div>

        {/* Timeline */}

        <div
          className="
relative
border-l-2
border-slate-200
ml-4
space-y-10
"
        >
          {timeline.map((item) => (
            <div
              key={item.id}
              className="
relative
pl-10
"
            >
              {/* Timeline icon */}

              <div
                className="
absolute
-left-5
w-10
h-10
bg-blue-600
rounded-full
flex
items-center
justify-center
text-white
"
              >
                <FaBriefcase />
              </div>

              {/* Timeline card */}

              <div
                className="
bg-white
rounded-2xl
p-6
shadow-sm
hover:shadow-lg
transition-all
duration-300
"
              >
                <p
                  className="
text-sm
font-medium
text-blue-600
mb-2
"
                >
                  {item.year}
                </p>

                <h3
                  className="
text-xl
font-bold
text-slate-800
mb-2
"
                >
                  {item.title}
                </h3>

                <h4
                  className="
text-slate-600
font-medium
mb-3
"
                >
                  {item.organization}
                </h4>

                <p
                  className="
text-slate-500
leading-7
"
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

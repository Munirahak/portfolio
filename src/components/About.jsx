import { FaGraduationCap, FaCode, FaBullseye } from "react-icons/fa";

const About = () => {
  const cards = [
    {
      id: 1,
      icon: <FaGraduationCap />,
      title: "Education",
      description:
        "Computer Science graduate with a passion for technology and continuous learning.",
    },

    {
      id: 2,
      icon: <FaCode />,
      title: "Tech Interests",
      description:
        "Frontend development, React, UI design, AI, and creating technology content.",
    },

    {
      id: 3,
      icon: <FaBullseye />,
      title: "Goals",
      description:
        "Building digital products that solve real-world problems while growing as a software developer.",
    },
  ];

  return (
    <section
      id="about"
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
        {/* Section heading */}

        <div
          className="
text-center
mb-14
"
        >
          <p
            className="
text-blue-600
font-medium
mb-3
"
          >
            About Me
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
            Get To Know Me
          </h2>

          <p
            className="
text-slate-500
max-w-2xl
mx-auto
leading-8
"
          >
            I'm passionate about building responsive web applications and
            creating digital experiences that are useful, clean, and
            user-focused.
          </p>
        </div>

        {/* Main Content */}

        <div
          className="
grid
md:grid-cols-2
gap-12
items-center
"
        >
          {/* Left side */}

          <div
            className="
space-y-6
"
          >
            <h3
              className="
text-2xl
font-bold
text-slate-900
"
            >
              Who am I?
            </h3>

            <p
              className="
text-slate-600
leading-8
"
            >
              I'm Munirah Abdulkarim, a frontend developer who enjoys building
              modern web applications with React and Tailwind CSS. I enjoy
              learning new technologies, solving problems, and creating projects
              that provide real value to users.
            </p>

            <p
              className="
text-slate-600
leading-8
"
            >
              Beyond coding, I enjoy sharing technology knowledge and
              continuously improving my skills.
            </p>
          </div>

          {/* Right side cards */}

          <div
            className="
grid
gap-6
"
          >
            {cards.map((card) => (
              <div
                key={card.id}
                className="
bg-white
p-6
rounded-2xl
shadow-sm
hover:shadow-lg
transition-all
duration-300
"
              >
                <div
                  className="
text-blue-600
text-2xl
mb-4
"
                >
                  {card.icon}
                </div>

                <h4
                  className="
font-bold
text-xl
mb-2
text-slate-800
"
                >
                  {card.title}
                </h4>

                <p
                  className="
text-slate-500
leading-7
"
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

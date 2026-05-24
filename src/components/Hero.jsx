import profileImage from "../assets/images/myphoto.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      pt-20
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        w-full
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
          order-2
          md:order-1
          "
        >
          <p
            className="
            text-blue-600
            font-medium
            "
          >
            Hello 👋
          </p>

          <h1
            className="
            text-4xl
            md:text-6xl
            font-bold
            leading-tight
            text-slate-900
            "
          >
            I'm Munirah Abdulkarim
          </h1>

          <h2
            className="
            text-xl
            md:text-2xl
            text-slate-600
            font-semibold
            "
          >
            Frontend Developer
          </h2>

          <p
            className="
            text-slate-500
            leading-8
            max-w-lg
            "
          >
            I build responsive and user-friendly web applications using modern
            technologies. Passionate about creating digital solutions and
            sharing technology knowledge.
          </p>

          {/* Buttons */}

          <div
            className="
            flex
            flex-wrap
            gap-4
            "
          >
            <a
              href="#projects"
              className="
              px-6
              py-3
              bg-blue-600
              text-white
              rounded-xl
              hover:scale-105
              transition
              duration-300
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
              px-6
              py-3
              border
              border-slate-300
              rounded-xl
              hover:bg-slate-100
              transition
              duration-300
              "
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right side */}

        <div
          className="
          flex
          justify-center
          order-1
          md:order-2
          "
        >
          <div
            className="
            w-[280px]
            h-[280px]
            md:w-[400px]
            md:h-[400px]
            rounded-full
            overflow-hidden
            shadow-xl
            "
          >
            <img
              src={profileImage}
              alt="Munirah"
              className="
              w-full
              h-full
              object-cover
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

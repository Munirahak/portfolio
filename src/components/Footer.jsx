import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
bg-slate-900
text-white
py-10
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
flex
flex-col
md:flex-row
justify-between
items-center
gap-6
"
        >
          <div>
            <h2
              className="
text-2xl
font-bold
"
            >
              Munirah
            </h2>

            <p
              className="
text-slate-400
mt-2
"
            >
              Frontend Developer building modern web experiences
            </p>
          </div>

          <div
            className="
flex
gap-6
text-xl
"
          >
            <a href="#" className="hover:text-blue-400 transition">
              <FaGithub />
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              <FaLinkedin />
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div
          className="
border-t
border-slate-700
mt-8
pt-6
text-center
text-slate-400
"
        >
          © {year} Munirah Abdulkarim
        </div>
      </div>
    </footer>
  );
};

export default Footer;

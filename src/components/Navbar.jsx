import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { navLinks } from "../data/navLinks";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="
fixed
top-0
left-0
w-full
bg-white/80
backdrop-blur-md
shadow-sm
z-50
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
h-20
flex
items-center
justify-between
"
      >
        {/* Logo */}

        <div
          className="
text-2xl
font-bold
text-slate-800
cursor-pointer
"
        >
          Munirah
        </div>

        {/* Desktop menu */}

        <ul
          className="
hidden
md:flex
items-center
gap-8
"
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.path}
                className="
text-slate-600
font-medium
hover:text-blue-600
transition
duration-300
"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile icon */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="
md:hidden
text-2xl
text-slate-700
"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={`

md:hidden
absolute
w-full
bg-white
shadow-md
transition-all
duration-300

${menuOpen ? "top-20 opacity-100" : "-top-96 opacity-0"}

`}
      >
        <ul
          className="
flex
flex-col
items-center
gap-6
py-8
"
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="
text-slate-700
hover:text-blue-600
transition
"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

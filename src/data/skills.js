import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiTailwindcss, SiFigma } from "react-icons/si";

export const skills = [
  {
    id: 1,
    category: "Frontend",
    items: [
      {
        name: "HTML",
        icon: FaHtml5,
      },

      {
        name: "CSS",
        icon: FaCss3Alt,
      },

      {
        name: "JavaScript",
        icon: FaJs,
      },

      {
        name: "React",
        icon: FaReact,
      },

      {
        name: "Tailwind",
        icon: SiTailwindcss,
      },
    ],
  },

  {
    id: 2,
    category: "Tools",
    items: [
      {
        name: "Git",
        icon: FaGitAlt,
      },

      {
        name: "GitHub",
        icon: FaGithub,
      },

      {
        name: "Figma",
        icon: SiFigma,
      },
    ],
  },

  {
    id: 3,
    category: "Currently Learning",
    items: [
      {
        name: "Advanced React",
        icon: FaReact,
      },
    ],
  },
];

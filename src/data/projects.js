import techGlossary from "../assets/images/techglossary.jpg";
import githubSearch from "../assets/images/githubsearch.jpg";
import edulink from "../assets/images/edulink.jpg";

export const projects = [
  {
    id: 1,
    title: "Tech Glossary",
    image: techGlossary,

    description:
      "A technology glossary application where users can search and explore technology terms.",

    tech: ["React", "Tailwind CSS", "Context API", "API"],

    github: "https://github.com/munirahak/tech-glossary",

    live: "https://tech-glossary.vercel.app",
  },

  {
    id: 2,
    title: "GitHub User Search",
    image: githubSearch,

    description:
      "A GitHub profile search application with filtering and user details.",

    tech: ["React", "GitHub API", "Tailwind"],

    github: "https://github.com/munirahak/github-search",

    live: "https://github-search.vercel.app",
  },

  {
    id: 3,
    title: "Edulink360",
    image: edulink,

    description:
      "A student learning platform interface designed to improve education access.",

    tech: ["React", "Tailwind CSS"],

    github: "https://github.com/munirahak/edulink",

    live: "https://edulink.vercel.app",
  },
];

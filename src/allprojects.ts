import type { Project } from "./types/projects.types";

export const allProjects: Project[] = [
  {
    id: "staatslieden",
    name: "Staatslieden",
    thumb: "/images/staatslieden_2.png",
    images: ["/images/staatslieden_2.png"],
    link: "/project",
    title: "Staatslieden",
    paragraphs: [
      { header: "Staatslieden is a Nextjs app router application.", text: "" },
    ],
    stack: ["Next.js, React, Tailwind, Auth.js, OAuth 2.0, "],
    demo: "https://www.staatsliedenbuurtamsterdam.nl/nl"
  },
  {
    id: "artinamsterdam",
    name: "Art in Amsterdam",
    thumb: "/images/artinamsterdam_2.png",
    images: ["/images/artinamsterdam_2.png"],
    link: "/artinamsterdam",
    title: "Art in Amsterdam",
    paragraphs: [
      { header: "Art in Amsterdam is a Nextjs app router application.", text: "" }
    ],
    stack: ["Nextjs, React, Tailwind, "],
    demo: "https://artinamsterdam-nextjs.vercel.app/"
  },
  {
    id: "realestateagent",
    name: "Real Estate Agent",
    thumb: "/images/elliecastelli_2.png",
    images: ["/images/elliecastelli_2.png"],
    link: "/realestateagent",
    title: "Real Estate Agent",
    paragraphs: [
      { header: "Real Estate Agent is a React/Redux Toolkit application.", text: "" },
    ],
    stack: ["React, Redux Toolkit, Sass"],
    demo: ""
  },
  {
    id: "eredivisie",
    name: "KNVB Eredivisie",
    thumb: "/images/eredivisie_2.png",
    images: ["/images/eredivisie_2.png"],
    link: "/eredivisie",
    title: "KNVB Eredivisie",
    paragraphs: [
      { header: "KNVB Eredivisie is a Nextjs app router application.", text: "" },
    ],
    stack: [""],
    demo: ""
  },
  {
    id: "searchrecipes",
    name: "Search Recipes",
    thumb: "/images/recipes_2.png",
    images: ["/images/recipes_2.png"],
    link: "/searchrecipes",
    title: "Search Recipes",
    paragraphs: [
      {header: "Search Recipes is a Vanilla JavaScript ES6 modules application.", text: ""}
    ],
    stack: [""],
    demo: ""
  },
  {
    id: "noudvandun",
    name: "Art",
    thumb: "/images/noudvandun_2.png",
    images: ["/images/noudvandun_2.png"],
    link: "/noudvandun",
    title: "Noud van Dun",
    paragraphs: [
      { header: "Noud van Dun is a React application.", text: "" }
    ],
    stack: [""],
    demo: ""
  }
];

import type { Project } from "./types/projects.types";

export const allProjects: Project[] = [
 
  {
    id: "artinamsterdam",
    name: "Art in Amsterdam",
    thumb: "/images/artinamsterdam.png",
    images: [
      "/images/screens/artinamsterdam.png",
      "/images/screens/artinamsterdam_mobile.png",
      "/images/screens/artinamsterdam_mobile_2.png",
      "/images/screens/artinamsterdam_1.png",
    ],
    title: "Art in Amsterdam",
    description: [
      {
        header: "Art in Amsterdam is a Nextjs app router application.",
        alinea1: "",
      },
    ],
    stack: [
      "Nextjs",
      "React",
      "Tailwind",
      "MongoDB",
      "OAuth 2.0",
      "NextAuth",
      "Leaflet",
      "Cloudinary",
    ],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "https://artinamsterdam-nextjs.vercel.app/",
  },
  
  {
    id: "realestateagent",
    name: "Real Estate Agent",
    thumb: "/images/elliecastelli.png",
    images: [
      "/images/screens/elliecastelli.png",
      "/images/screens/elliecastelli_1.png",
      "/images/screens/elliecastelli_mobile.png",
      "/images/screens/elliecastelli_mobile_1.png",
    ],
    title: "Real Estate Agent",
    description: [
      {
        header: "Real Estate Agent is a React/Redux Toolkit application.",
        alinea1: "",
      },
    ],
    stack: ["React", "Redux Toolkit", "Sass", "Express", "Stripe"],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "",
  },
  {
    id: "eredivisie",
    name: "KNVB Eredivisie",
    thumb: "/images/eredivisie.png",
    images: [
      "/images/screens/eredivisie.png",
      "/images/screens/eredivisie_mobile.png",
    ],
    title: "KNVB Eredivisie",
    description: [
      {
        header: "KNVB Eredivisie is a Nextjs app router application.",
        alinea1: "",
      },
    ],
    stack: [""],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "",
  },
  {
    id: "searchrecipes",
    name: "Search Recipes",
    thumb: "/images/recipes.png",
    images: ["/images/recipes_2.png"],
    title: "Search Recipes",
    description: [
      {
        header:
          "Search Recipes is a Vanilla JavaScript ES6 modules application.",
        alinea1: "",
      },
    ],
    stack: [""],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "",
  },
  {
    id: "noudvandun",
    name: "Art",
    thumb: "/images/noudvandun.png",
    images: ["/images/noudvandun_2.png"],
    title: "Noud van Dun",
    description: [
      { header: "Noud van Dun is a React application.", alinea1: "" },
    ],
    stack: [""],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "",
  },
   {
    id: "staatslieden",
    name: "Staatslieden",
    thumb: "/images/staatslieden.png",
    images: [
      "/images/screens/staatslieden.png",
      "/images/screens/staatslieden_mobile.png",
      "/images/screens/staatslieden_mobile_2.png",
      "/images/screens/staatslieden_mobile_3.png",
    ],
    title: "Staatslieden",
    description: [
      {
        header:
          "A Next.js application dedicated to De Staatsliedenbuurt, a neighbourhood in the western part of Amsterdam.",
        alinea1:
          "Staatsliedenbuurt Amsterdam is a comprehensive, bilingual web application dedicated to the Staatsliedenbuurt neighbourhood in Amsterdam-West.\nThe platform brings together local information, community interaction, neighbourhood history, demographics, news, cultural activities and practical services in one central digital environment.",
        alinea2: "",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind",
      "NextAuth.js",
      "OAuth 2.0",
      "Next-intl",
      "Cloudinary",
      "MongoDB",
      "SWR",
    ],
    features: [
      {
        header: "A feature-rich, interactive neighbourhood web application",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "https://www.staatsliedenbuurtamsterdam.nl",
  },
];

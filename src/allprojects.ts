import type { Project } from "./types/projects.types";

export const allProjects: Project[] = [
  {
    id: "staatslieden",
    thumb: "/images/staatslieden.png",
    images: [
      "/images/screens/staatslieden.png",
      "/images/screens/staatslieden_2.png",
      "/images/screens/staatslieden_mobile_1.png",
      "/images/screens/staatslieden_mobile_2.png",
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
    demo: "https://www.staatsliedenbuurtamsterdam.nl/nl",
    code: "https://github.com/Noud63/staatsliedenbuurt_amsterdam"
  },
  {
    id: "artinamsterdam",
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
    demo: "https://artinamsterdam-nextjs.vercel.app",
    code: "https://github.com/Noud63/artinamsterdam_nextjs"
  },
  {
    id: "realestateagent",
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
        header: "Real Estate Agent is a React application.",
        alinea1: "",
      },
    ],
    stack: ["React", "Redux Toolkit", "Sass", "Express(Node.js)", "Stripe"],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "",
    code: "https://github.com/Noud63/real-estate-agent"
  },
  {
    id: "eredivisie",
    thumb: "/images/eredivisie.png",
    images: [
      "/images/screens/eredivisie.png",
      "/images/screens/eredivisie_1.png",
      "/images/screens/eredivisie_mobile.png",
      "/images/screens/eredivisie_mobile_1.png",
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
    demo: "https://dutchfootballleague.vercel.app",
    code: "https://github.com/Noud63/dutchfootballleague"
  },
  {
    id: "searchrecipes",
    thumb: "/images/recipes.png",
    images: ["/images/screens/foodfreak.png", "/images/screens/foodfreak_1.png", "/images/screens/foodfreak_mobile.png", "/images/screens/foodfreak_mobile_1.png"],
    title: "Food Freak",
    description: [
      {
        header:
          "Food Freak is a Vanilla JavaScript ES6 modules application.",
        alinea1: "",
      },
    ],
    stack: ["Javascript ES6 modules", "Sass", "Parcel"],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "https://food-freak.vercel.app/",
    code: "https://github.com/Noud63/food_freak"
  },
  {
    id: "noudvandun",
    thumb: "/images/noudvandun.png",
    images: ["/images/screens/noudvandun.png", "/images/screens/noudvandun_1.png", "/images/screens/noudvandun_mobile.png", "/images/screens/noudvandun_mobile_1.png"],
    title: "Noud van Dun",
    description: [
      { header: "Noud van Dun is a React application showcasing artworks created by the author, along with additional features.", alinea1: "" },
    ],
    stack: ["React + Vite", "Tailwind"],
    features: [
      {
        header: "",
        alinea1: "",
        alinea2: "",
      },
    ],
    demo: "https://www.noudvandun.nl",
    code: "https://github.com/Noud63/mywebsite"
  },
];

import { useParams, ScrollRestoration } from "react-router-dom";
import { allProjects } from "../allprojects";
import type { Project } from "../types/projects.types";
import { Link } from "react-router-dom";
import LightBoxComponent from "../components/LightBoxComponent";
import { useState } from "react";

function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Find the project by ID
  const project: Project | undefined = allProjects.find(
    (project) => project.id === id,
  );

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Project not found</h1>
      </div>
    );
  }

  const openLightbox = (image: string) => {
    setLightboxImage(image);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  return (
    <div className="min-h-screen text-[#ff7000] px-6 max-xsm:px-2 mb-20 max-w-[1230px] mx-auto">
      <div
        className="fixed inset-0 bg-[url(/images/raster_2.png)] bg-cover opacity-20 bg-no-repeat pointer-events-none"
        aria-hidden="true"
      />
      <div className="h-auto relative mx-auto px-4 sm:px-6 lg:px-8 border mt-14 rounded-4xl pb-0 max-xsm:px-2 max-xsm:border-none pb-20">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff7000] text-center w-[190px] py-1 text-[#1d0431] px-6 text-xl rounded-full shadow-[0_0_30px_#ff7000] ">
          Selected Project
        </div>
        <h1 className="flex flex-col text-xl font-semibold mt-12 max-xsm:pt-12">
          <span className="border-b w-fit">Name: </span>
          <span>{project.title.toUpperCase()}</span>
        </h1>

        <section className="mt-6">
          {project.description.map((desc, index) => (
            <div key={index}>
              <h2 className="flex flex-col">
                <span className="text-xl font-semibold w-fit border-b">Description: </span>
                <span className="text-lg">{desc.header}</span>
              </h2>
              <p className="text-lg whitespace-pre-line">{desc.alinea1}</p>
              <p className="text-lg whitespace-pre-line">{desc.alinea2}</p>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <header className="text-xl font-semibold pr-2 w-fit border-b">Stack:</header>
          <div className="flex flex-wrap">

            {project?.stack.map((tool) => (
              <span className="text-lg pr-2">{tool},</span>
            ))}
          </div>
        </section>



        <section className="flex flex-col mt-6">
          <span className="text-xl font-semibold pr-2 w-fit border-b">Features:</span>
            {project.features.map((feature) => (
              <div className="text-lg">{feature.header}</div>
              ))}

        </section>

        <section className="flex flex-col mt-6">
          <span className="text-xl font-semibold pr-2 w-fit border-b">Demo:</span>
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            <span className="text-lg pr-2">{project.demo}</span>
          </a>
        </section>

        <section className="text-xl font-semibold mt-6 w-fit border-b">Screens:</section>
        <div className="flex flex-wrap gap-8 mt-6">
          {project.images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <img
                src={image}
                alt={project.name}
                className="max-h-[200px] w-auto object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-16 w-full justify-center text-center">
          <Link
            to="/"
            className="w-[190px] flex justify-center inline-flex items-center px-6 py-2 border border-[#ff7000] text-base font-medium rounded-full"
          >
            Back to Projects
          </Link>
        </div>
      </div>
      <ScrollRestoration />

      {isLightboxOpen && (
        <LightBoxComponent
          image={lightboxImage}
          isOpen={isLightboxOpen}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}

export default ProjectPage;

import { useParams, ScrollRestoration } from "react-router-dom";
import { allProjects } from "../allprojects";
import type { Project } from "../types/projects.types";
import { Link } from "react-router-dom";
import { useState } from "react";
import LightBoxComponent from "../components/LightBoxComponent";
import "yet-another-react-lightbox/styles.css";

function ProjectPage() {
  const { id } = useParams<{ id: string }>();

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null,
  );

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

  console.log({
    projectId: project.id,
    projectTitle: project.title,
    images: project.images,
    imageCount: project.images.length,
  });

  const openLightbox = (image: string) => {
    // Find the index of the clicked image in the project's images array
    const index = project.images.indexOf(image);
    if (index !== -1) {
      setSelectedImageIndex(index);
      setLightboxOpen(true);
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImageIndex(null);
  };

  return (
    <div className="min-h-screen text-[#ff7000] px-6 max-xsm:px-2 mb-20 max-w-[1230px] mx-auto">
      <div
        className="fixed inset-0 bg-[url(/images/raster_2.png)] bg-cover opacity-20 bg-no-repeat pointer-events-none"
        aria-hidden="true"
      />
      <div className="h-auto relative mx-auto px-6 border-t border-b mt-14  pb-0 max-xsm:px-4 pb-20">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff7000] text-center min-w-[190px] py-1 text-[#1d0431] px-6 text-xl rounded-full shadow-[0_0_30px_#ff7000] max-xmd:text-lg">
          Selected Project
        </div>

        <section>
          {project.description.map((desc, index) => (
            <div key={index}>
              <h1 className="flex flex-col text-xl font-semibold mt-10 mb-4">
                <span className="border-b w-fit mb-2">Title: </span>
                <span>{project.title.toUpperCase()}</span>
              </h1>
              <h2 className="flex flex-col">
                <span className="text-xl font-semibold w-fit border-b mb-1">
                  Description:{" "}
                </span>
                <span className="text-lg">{desc.header}</span>
              </h2>
              <p className="text-lg whitespace-pre-line">{desc.alinea1}</p>
              <p className="text-lg whitespace-pre-line">{desc.alinea2}</p>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <header className="text-xl font-semibold pr-2 w-fit border-b mb-1">
            Stack:
          </header>
          <div className="flex flex-wrap">
            {project?.stack.map((tool, index) => (
              <span key={index} className="text-lg pr-2">
                {tool}
                {index < project.stack.length - 1 ? "," : ""}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col mt-6">
          <span className="text-xl font-semibold pr-2 w-fit border-b mb-1">
            Features:
          </span>
          {project.features.map((feature, index) => (
            <div key={index}>
              <h3 className="text-lg font-medium">{feature.header}</h3>
              {feature.alinea1 && (
                <p className="text-lg mt-1">{feature.alinea1}</p>
              )}
              {feature.alinea2 && (
                <p className="text-lg mt-1">{feature.alinea2}</p>
              )}
            </div>
          ))}
        </section>

        <section className="flex flex-col mt-6">
          <span className="text-xl font-semibold pr-2 w-fit border-b mb-1">
            Demo:
          </span>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg pr-2 text-[#ff7000] hover:underline"
            >
              View demo here.
            </a>
          ) : (
            <span className="text-lg pr-2">No demo available</span>
          )}
        </section>

        <section className="flex flex-col mt-6">
          <span className="text-xl font-semibold pr-2 w-fit border-b mb-1">
            Code:
          </span>
          {project.code ? (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg pr-2 text-[#ff7000] hover:underline flex flex-wrap"
            >
              View code here.
            </a>
          ) : (
            <span className="text-lg pr-2">No code available</span>
          )}
        </section>

        <section className="text-xl font-semibold mt-6 w-fit border-b">
          Screens:
        </section>
        <div className="grid grid-cols-4 mt-6 gap-[5%] max-xmd:grid-cols-2 max-w-full">
          {project.images.map((image) => (
            <div
              key={image}
              className="overflow-hidden cursor-pointer rounded-lg w-full"
              onClick={() => openLightbox(image)}
            >
              <img
                src={`${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`}
                alt={project.title}
                className="w-full max-h-[136px] object-contain"
              />
            </div>
          ))}
        </div>

        <div className=" mt-4 w-full justify-center text-center">
          <Link
            to="/"
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#1a022b] w-[190px] flex justify-center inline-flex items-center 
            px-6 py-2 border border-[#ff7000] text-lg font-medium rounded-full"
          >
            Back to Projects
          </Link>
        </div>
      </div>
      <ScrollRestoration />

      {lightboxOpen && selectedImageIndex !== null && (
        <LightBoxComponent
          key={project.id}
          images={project.images}
          currentIndex={selectedImageIndex}
          isOpen={lightboxOpen}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}

export default ProjectPage;

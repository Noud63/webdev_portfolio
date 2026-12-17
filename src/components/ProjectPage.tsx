import { useParams } from "react-router-dom";
import { allProjects } from "../allprojects";
import type { Project } from "../types/projects.types";

function ProjectPage() {
  const { id } = useParams<{ id: string }>();

  // Find the project by ID
  const project: Project | undefined = allProjects.find(project => project.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Project not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen projectpage text-[#ff7000]">
      {/* Project header with title */}
       <div
        className="fixed inset-0 bg-[url(/images/raster_2.png)] bg-cover opacity-20 bg-no-repeat pointer-events-none"
        aria-hidden="true"
      />
      
        <div className="mx-auto px-4 sm:px-6 lg:px-8 ">
          <h1 className="text-4xl font-bold py-4 mb-8">{project.title.toUpperCase()}</h1>

          {/* Project image gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {project.images.map((image, index) => (
              <div key={index} className="overflow-hidden">
                <img
                  src={image}
                  alt={`${project.name} ${index + 1}`}
                  className="max-w-[200px] h-auto object-cover"
                />
              </div>
            ))}
          </div>

          {/* Project details */}
          <div className="prose max-w-none">
            {project.paragraphs.map((paragraph, index) => (
              <div key={index} className="mb-6">
                <h2 className="text-2xl font-semibold mb-3">{paragraph.header}</h2>
                <p className="text-lg leading-relaxed">{paragraph.text}</p>
              </div>
            ))}
          </div>

          {/* Back to projects button */}
          <div className="mt-12">
            <a
              href="/"
              className="inline-flex items-center px-6 py-3 border border-[#ff7000] text-base font-medium rounded-full"
            >
              Back to Projects
            </a>
          </div>
        </div>
      </div>
  );
}

export default ProjectPage;
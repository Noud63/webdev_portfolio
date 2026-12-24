import { Link } from "react-router-dom";
import { allProjects } from "../allprojects.ts"

const ProjectsSelect = () => {

  return (
    <div
      className="relative flex text-xl h-auto text-[#ff7000] mx-6 border border-[#ff7000] mb-18 rounded-4xl mt-6
       pb-20 max-xmd:text-xl max-sm:mx-2 max-xsm:text-lg max-xsm:pb-14"
      id="projectsselect"
    >
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff7000] text-center min-w-[200px] py-1 text-[#1d0431] px-6 text-xl rounded-full shadow-[0_0_30px_#ff7000] max-xmd:text-lg">
        Selected Projects
      </div>
      <div className="grid grid-cols-3 mt-22 w-full gap-20 max-md:grid-cols-2 max-xsm:gap-10 max-xsm:mt-20 max-xxsm:grid-cols-1 px-8">
        {allProjects?.map((project) => (
            <Link to={`/projects/${project.id}`} key={project.id} className="flex flex-col items-center cursor-pointer">
              <img
                src={`${import.meta.env.BASE_URL}${project.thumb.replace(/^\//, '')}`}
                alt=""
                className="border-2 rounded-full w-[200px] shadow-[0_0_30px_#ff7000] max-xmd:w-[150px] max-xsm:w-[100px]"
              />
              <div className="mt-8 max-xsm:mt-2">{project.title}</div>
            </Link>

        ))}
      </div>
     
    </div>
  );
};

export default ProjectsSelect;

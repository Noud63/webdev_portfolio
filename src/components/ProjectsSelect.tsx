
// import { Link } from "react-router-dom";
import { allProjects } from "../allprojects.ts"

const ProjectsSelect = () => {
  console.log(allProjects)

  return (
    <div
      className="relative flex text-xl h-auto text-[#ff7000] mx-6 border border-[#ff7000] mb-40 rounded-4xl mt-6
       pb-20 max-xmd:text-xl max-sm:mx-2 max-xsm:text-lg max-xsm:pb-14"
      id="projectsselect"
    >
      <div className="absolute w-[190px] -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-6 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
        Selected Projects
      </div>
      <div className="grid grid-cols-3 mt-22 w-full gap-20 max-md:grid-cols-2 max-xsm:gap-10 max-xsm:mt-20 max-xxsm:grid-cols-1 px-8">
        {allProjects?.map((project: { link: string; id: string; images: string[]; thumb: string; name: string }) => (
            <div key={project.id} className="flex flex-col items-center cursor-pointer">
              <img
                src={project.thumb}
                alt=""
                className="border-2 rounded-full w-[200px] max-xsm:w-[150px] shadow-[0_0_30px_#ff7000]"
              />
              <div className="mt-8 max-xsm:mt-2">{project.name}</div>
            </div>
          
        ))}
      </div>
    </div>
  );
};

export default ProjectsSelect;

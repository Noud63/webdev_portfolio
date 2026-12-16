
const Projects = () => {
  return (
    <div className="relative flex mt-12 text-[#ff7000] flex-col border border-[#ff7000] rounded-4xl w-full max-w-[100%] max-xlg:max-w-[50%] max-sm:max-w-[100%]">
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-10 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
        Projects
      </div>

      
      <div className="relative max-xlg:text-[12px] min-h-full">
        <div className="flex min-h-72 flex-col items-center justify-center text-lg w-full h-full rounded-xl">
        <a href="#projectsselect" className="flex justify-center rounded-full px-10 py-1 border border-[#ff7000] cursor-pointer">
          View Projects
        </a>
      </div>
        <div className="absolute whitespace-nowrap animate-[float-around_12s_ease-in-out_infinite] [animation-delay:-2s] [animation-direction:reverse] ">
          Staatslieden
        </div>
        <div className="absolute opacity-70  whitespace-nowrap animate-[float-around_14s_ease-in-out_infinite]">
          Ellie Castelli
        </div>
        <div className="absolute opacity-80 whitespace-nowrap animate-[float-around_16s_ease-in-out_infinite] [animation-delay:-4s] [animation-direction:reverse]">
          Art in Amsterdam
        </div>
        <div className="absolute opacity-50 whitespace-nowrap animate-[float-around_18s_ease-in-out_infinite] [animation-delay:-2s]">
          Real Estate Agent
        </div>
        <div className="absolute opacity-40 whitespace-nowrap animate-[float-around_20s_ease-in-out_infinite] [animation-delay:-8s] [animation-direction:reverse]">
          Eredivisie
        </div>
        <div className="absolute opacity-30 whitespace-nowrap animate-[float-around_22s_ease-in-out_infinite]">
          Leerhuis Amsterdam
        </div>
        <div className="absolute opacity-30 whitespace-nowrap animate-[float-around_24s_ease-in-out_infinite] [animation-direction:reverse] [animation-delay:-10s]">
          Noud van Dun
        </div>
        <div className="absolute opacity-50 whitespace-nowrap animate-[float-around_26s_ease-in-out_infinite]">
          Car Rental
        </div>
        <div className="absolute opacity-30 whitespace-nowrap animate-[float-around_28s_ease-in-out_infinite] [animation-direction:reverse]">
          Dashboard
        </div>
        <div className="absolute opacity-60 whitespace-nowrap animate-[float-around_30s_ease-in-out_infinite] ">
          Pig Game
        </div>
        <div className="absolute opacity-90 whitespace-nowrap animate-[float-around_35s_ease-in-out_infinite] [animation-direction:reverse]">
          Take a Break
        </div>
      </div>
    </div>
  );
};

export default Projects;

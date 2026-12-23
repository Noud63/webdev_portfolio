const Projects = () => {
  return (
    <div className="relative flex mt-12 text-[#ff7000] flex-col min-h-[600px] border border-[#ff7000] rounded-4xl w-full max-w-[100%] max-xlg:max-w-[50%] max-sm:max-w-[100%]">
      <div
        className="absolute w-[190px] -top-4 left-1/2 -translate-x-1/2 text-center text-xl bg-[#ff7000]
      text-[#1d0431] px-6 py-1 rounded-full shadow-[0_0_30px_#ff7000] max-xlg:px-10 max-xlg:w-[140px] z-[999]"
      >
        <span className="max-xlg:hidden">Projects</span> Pool
      </div>

      <div className="relative flex items-center max-xlg:text-[12px] min-h-[600px] overflow-hidden">
        <div className="flex items-center justify-center text-lg w-full h-full rounded-xl">
          <a
            href="#projectsselect"
            className="flex justify-center rounded-full w-[190px] px-6 py-1 border border-[#ff7000] cursor-pointer max-xlg:w-[140px] z-2"
          >
            Take a Dip
          </a>
        </div>
        <div className="absolute whitespace-nowrap text-xl animate-[float-around_12s_ease-in-out_infinite] [animation-delay:-2s] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Staatsliedenbuurt
        </div>
        <div className="absolute opacity-80  whitespace-nowrap animate-[float-around_14s_ease-in-out_infinite] max-sm:max-w-[90vw]">
          Ellie Castelli
        </div>
        <div className="absolute opacity-90 whitespace-nowrap animate-[float-around_16s_ease-in-out_infinite] [animation-delay:-4s] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Art in Amsterdam
        </div>
        <div className="absolute opacity-70 whitespace-nowrap animate-[float-around_18s_ease-in-out_infinite] [animation-delay:-2s] max-sm:max-w-[90vw]">
          Real Estate Agent
        </div>
        <div className="absolute opacity-50 whitespace-nowrap animate-[float-around_20s_ease-in-out_infinite] [animation-delay:-8s] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Eredivisie
        </div>
        <div className="absolute opacity-40 whitespace-nowrap animate-[float-around_22s_ease-in-out_infinite] max-sm:max-w-[90vw]">
          Leerhuis Amsterdam
        </div>
        <div className="absolute opacity-30 whitespace-nowrap animate-[float-around_24s_ease-in-out_infinite] [animation-direction:reverse] [animation-delay:-10s] max-sm:max-w-[90vw]">
          Noud van Dun
        </div>
        <div className="absolute opacity-60 text-sm whitespace-nowrap animate-[float-around_26s_ease-in-out_infinite] max-sm:max-w-[90vw]">
          Car Rental
        </div>
        <div className="absolute opacity-30 whitespace-nowrap animate-[float-around_28s_ease-in-out_infinite] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Dashboard
        </div>
        <div className="absolute opacity-60 whitespace-nowrap animate-[float-around_30s_ease-in-out_infinite] max-sm:max-w-[90vw]">
          Pig Game
        </div>
        <div className="absolute opacity-90 whitespace-nowrap animate-[float-around_35s_ease-in-out_infinite] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Take a Break
        </div>
        <div className="absolute opacity-70 whitespace-nowrap animate-[float-diagonal_28s_ease-in-out_infinite] [animation-direction:reverse] max-sm:max-w-[90vw]">
          Countries of Europe
        </div>
      </div>
      <div className="bgx-floating-bubbles" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

export default Projects;

const Projects = () => {
  return (
    <div className="relative flex mt-12 text-[#ff7000] flex-col border border-[#ff7000] rounded-4xl w-full max-w-[100%] p-4 py-18 max-xlg:max-w-[50%] max-sm:max-w-[100%]">
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-black px-10 py-1  rounded-full shadow-[0_0_30px_#ff7000]">
        Projects
      </div>

      <div className="flex flex-col items-center justify-center text-lg w-full h-full rounded-xl">
        <div className="flex justify-center rounded-full px-10 py-1 border border-[#ff7000] cursor-pointer">
          Projects
        </div>
      </div>
    </div>
  );
};

export default Projects;

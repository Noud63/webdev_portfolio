const ProjectsSelect = () => {
  return (
    <div
      className="flex text-2xl h-[700px] text-[#ff7000] mx-6 border-b-4 border-dotted border-[#ff7000] mb-40 border-t-4 border-dotted border-[#ff7000]"
      id="projectsselect"
    >
      <div className="flex mt-12 mx-20 w-full justify-between">
        <div className="max-w-[200px] flex flex-col items-center">
          <img
            src="/images/staatslieden.png"
            alt=""
            className="border-4 rounded-full"
          />
          <div className="mt-8">Staatslieden</div>
        </div>
        <div className="max-w-[200px] flex flex-col items-center">
          <img
            src="/images/elliecastelli.png"
            alt=""
            className="border-4 rounded-full"
          />
          <div className="mt-8">Art in Amsterdam</div>
        </div>
        <div className="max-w-[200px] flex flex-col items-center">
          <img
            src="/images/staatslieden.png"
            alt=""
            className="border-4 rounded-full"
          />
          <div className="mt-8">Real Estate Agent</div>
        </div>
        <div className="max-w-[200px] flex flex-col items-center">
          <img
            src="/images/elliecastelli.png"
            alt=""
            className="border-4 rounded-full"
          />
          <div className="mt-8">KNVB Eredivisie</div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSelect;

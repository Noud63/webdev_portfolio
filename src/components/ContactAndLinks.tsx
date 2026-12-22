const ContactAndLinks = () => {
  return (
    <div
      className="flex text-xl text-[#ff7000] mx-6 
       mb-40 max-xmd:text-xl max-sm:mx-2 max-xsm:text-lg max-xsm:pb-14 gap-8 flex-row max-xmd:flex-col"
    >
      <div className="relative flex justify-center items-center w-1/2 h-[200px] border border-[#ff7000] rounded-4xl max-xmd:w-full">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-10 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
          Contact
        </div>
        <div className="w-full flex justify-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/email.png`} alt="" className="w-[30px]"/>noudvandun@gmail.com
          </div>
       </div>
        <div className="relative flex justify-center items-center flex-col w-1/2 h-[200px] border border-[#ff7000] rounded-4xl max-xmd:w-full max-xmd:mt-8">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-10 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
          Links
        </div>
        <div className="flex w-full justify-center">
          <a
            href="https://www.noudvandun.nl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex w-full items-center gap-2"><img src={`${import.meta.env.BASE_URL}images/link.png`} alt="" className="w-[20px] h-[20px] rotate-45"/><span>My work as an artist</span></div>
          </a>
        </div>
        <div>
          <a
            href="https://github.com/Noud63?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex w-full items-center gap-2"><img src={`${import.meta.env.BASE_URL}images/link.png`} alt="" className="w-[20px] h-[20px] rotate-45"/><span>All repo's at Github</span></div>
          </a>
        </div>
        <div>
          <a
            href="https://www.linkedin.com/in/a-j-h-dun-270b665b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex w-full items-center gap-2"><img src={`${import.meta.env.BASE_URL}images/link.png`} alt="" className="w-[20px] h-[20px] rotate-45"/><span>LinkedIn</span></div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactAndLinks;

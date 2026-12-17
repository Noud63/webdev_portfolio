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
        <div>Email:noudvandun@gmail.com</div>
       </div>
        <div className="relative flex justify-center items-center flex-col w-1/2 h-[200px] border border-[#ff7000] rounded-4xl max-xmd:w-full max-xmd:mt-8">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-10 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
          Links
        </div>
        <div>
          <a
            href="https://www.noudvandun.nl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Art: My work as an artist and more...
          </a>
        </div>
        <div>
          <a
            href="https://github.com/Noud63?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            Github: All repo's at github
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactAndLinks;

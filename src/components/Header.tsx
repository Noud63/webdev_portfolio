const Header = () => {
  return (
    <header className="mx-6 pb-2 pt-6 max-md:mx-2">
      <div className="flex flex-col">
        <span className="flex flex-col text-6xl text-[#ff7000] tracking-widest leading-none max-md:text-4xl max-md:text-center max-xmd:text-center">
          <span>HI, I'M <span className="max-xmd:hidden">NOUD VAN DUN</span> </span>
          <span className="xmd:hidden">NOUD VAN DUN</span>
        </span>
        <div className="flex text-md text-[#ff7000] tracking-wide max-md:flex-col max-xmd:text-center max-sm:mt-4">
          <span className="tracking-widest max-md:px-6">I built modern, scalable, UX-friendly web applications. Turning complex ideas into clean, intuitive and high-performing experiences.</span>
       
        </div>
      </div>
    </header>
  );
};

export default Header;

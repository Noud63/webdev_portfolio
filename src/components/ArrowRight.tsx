const Arrow_right = () => {
  return (
    <div className="flex justify-center items-center mt-12 text-[#ff7000] w-full max-w-[200px] p-8 
    max-xlg:max-w-[140px] max-sm:rotate-90 max-sm:max-w-[100%] max-sm:mt-12 max-sm:mb-4 max-xmd:hidden">
      <img src={`${import.meta.env.BASE_URL}images/arrow.png`} className="max-sm:w-[80px]"/>
    </div>
  );
};

export default Arrow_right;

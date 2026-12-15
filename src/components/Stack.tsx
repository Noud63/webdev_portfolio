const Stack = () => {
  return (
    <div className="relative flex mt-12 text-[#ff7000] flex-col border border-[#ff7000] rounded-4xl w-full max-w-[20%] p-4 py-18 max-xlg:max-w-[50%] max-sm:max-w-[100%]">
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl bg-[#ff7000] text-[#1d0431] px-10 py-1 rounded-full shadow-[0_0_30px_#ff7000]">
        Stack
       </div> 

      <div className="flex flex-col items-center justify-center text-lg w-full h-full rounded-xl">
        <div className="flex flex-col gap-8">
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            JavaScript
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            React
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            Nextjs
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            Tailwind
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            TypeScript
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            MongoDB
          </div>
          <div className="flex justify-center rounded-full px-6 py-1 border border-[#ff7000]">
            and more...
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stack;

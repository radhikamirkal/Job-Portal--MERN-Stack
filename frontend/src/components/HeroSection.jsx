import { Search } from "lucide-react";
import React from "react";

const HeroSection = () => {
  return (
    <div className="text-center">
      <div className="flex flex-col gap-2 my-10">
        <span className="mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#f83002] font-medium">
          No. 1 Job Hunt Website
        </span>
        <h1 className="text-5xl font-bold">
          Search, Apply & <br />
          Get Your <span className="text-[#6a38c2]">Dream Job</span>
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum iusto
          iste, quasi voluptate dicta, corporis doloremque quisquam deleniti cumque
        </p>
        <div className="flex w-[40%] shadow-lg border border-gray-200 rounded-full items-stretch mx-auto overflow-hidden bg-white">
  
  <input
    type="text"
    placeholder="Find your dream job here..."
    className="outline-none w-full px-4 py-3 bg-white placeholder:text-gray-400"
  />

  <button className="bg-[#6a38c2] px-5 flex items-center justify-center">
    <Search className="h-5 w-5 text-white" />
  </button>

</div>
      </div>
    </div>
  );
};

export default HeroSection;

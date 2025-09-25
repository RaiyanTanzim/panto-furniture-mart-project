import React from "react";
import bannerImg from "../../assets/banner.png";
import { FaSearch } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="h-screen relative bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="md:pt-44 pt-24 px-2 text-center space-y-6 md:w-1/2 mx-auto">
        <h1 className="text-4xl lg:text-6xl font-medium lg:leading-tight leading-snug">
          Make Your Interior More Minimalistic & Modern
        </h1>
        <p className="text-2xl text-gray-300 lg:w-1/2 mx-auto">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>

        {/* search bar */}
        <div className="relative inline-block z-30 mt-4">
          <input
            type="text"
            placeholder="Search Furniture"
            className="w-full md:w-80 py-3 px-6 bg-white/15  placeholder:text-white rounded-full border border-gray-300 focus:outline-none"
          />
          <div className="absolute right-2 top-2.5  bg-primary rounded-full p-1.5 cursor-pointer">
            <FaSearch className="text-xl" />
          </div>
        </div>
      </div>

      {/* bottom blur effect */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 -mb-2 bg-gradient-to-t from-white via-transparent to-transparent blur-sm" />
    </section>
  );
}

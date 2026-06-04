import React from 'react';

const Banner = () => {
  return (
    <section className="relative w-full min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat px-6 md:px-16 lg:px-24 py-20"
      style={{
      
        backgroundImage: `linear-gradient(to right, rgba(2, 6, 24, 0.85), rgba(2, 6, 24, 0.65)), url('/assets/Banner.png')`
      }}
    >
      <div className="max-w-4xl space-y-6 z-10">
        
        {/* Top Glassmorphic Badge */}
        <div className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs md:text-sm font-normal tracking-wide">
          Sports Facility Booking Platform
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
          Find & Book Your Favorite <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#258fff] to-[#3b82f6]">
            Sports Facilities
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-sm md:text-base text-gray-300/90 font-light leading-relaxed tracking-wide">
          Discover premium football fields, cricket grounds, badminton courts, gyms, 
          and more — all in one place. Fast booking, smooth experience, and top-
          rated venues.
        </p>

        {/* Explore Button */}
        <div className="pt-2">
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0091ff] to-[#0062ff] text-white font-medium text-sm md:text-base shadow-lg shadow-blue-500/20 hover:opacity-95 hover:-translate-y-1 transition-all duration-300 active:scale-[0.98]">
  Explore Facilities
  {/* Right Arrow Icon */}
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={2.5} 
    stroke="currentColor" 
    className="w-4 h-4"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
</button>
        </div>

      </div>

      {/* Decorative Star element */}
      <div className="absolute bottom-8 right-8 text-white/20 text-2xl hidden md:block select-none">
        ✦
      </div>
    </section>
  );
};

export default Banner;
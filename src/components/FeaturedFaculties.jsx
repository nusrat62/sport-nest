import React from "react";
import { Button } from "@heroui/react";
import Link from "next/link";
import { ArrowChevronRight } from "@gravity-ui/icons";
import FacilityCard from "./FacilityCard";

const FeaturedFaculties = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_SERVER_URL is not defined in .env file");
  }

  let facilities = [];

  try {
    const res = await fetch(`${baseUrl}/facilities`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch facilities from server");
    }

    const data = await res.json();

    facilities = Array.isArray(data)
      ? data
      : Array.isArray(data?.facilities)
      ? data.facilities
      : [];
  } catch (error) {
    console.error("Fetch error:", error);
    facilities = [];
  }

  const featuredFacilities = facilities.slice(0, 6);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900">
          Featured Facilities
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Explore our most popular and highly rated sports facilities for football, cricket, badminton, swimming, and more.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {featuredFacilities.map((facility) => (
          <FacilityCard key={facility._id} facility={facility} />
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-center items-center mt-12">
        <Button className="bg-gradient-to-r from-sky-500 to-blue-700 text-white font-semibold rounded-2xl px-7 h-12 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_rgba(59,130,246,0.4)] active:scale-95">
          <Link href="/all-facilities" className="flex items-center gap-2">
            View All Facilities
            <ArrowChevronRight />
          </Link>
        </Button>
      </div>

    </div>
  );
};

export default FeaturedFaculties;
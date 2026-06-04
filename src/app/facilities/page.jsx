export const dynamic = "force-dynamic";

import FacilityCard from "@/components/FacilityCard";

const AllFacilitiesPage = async () => {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_SERVER_URL is not defined in .env file");
  }

  let facilities = [];

  try {
    const res = await fetch(`${
      process.env.NEXT_PUBLIC_SERVER_URL
    }/facilities`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch facilities");
    }

    const data = await res.json();

    facilities = Array.isArray(data)
      ? data
      : Array.isArray(data?.facilities)
      ? data.facilities
      : [];
  } catch (err) {
    console.error("Fetch error:", err);
  }

  if (!facilities.length) {
    return (
      <div className="p-6 md:p-10 text-center text-gray-500">
        No facilities found
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        All Facilities
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((facility) => (
          <FacilityCard key={facility._id} facility={facility} />
        ))}
      </div>
    </div>
  );
};

export default AllFacilitiesPage;
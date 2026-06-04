import { EditModal } from "@/components/EditModal";
import Image from "next/image";
import { DeleteAlert } from "@/components/DeleteAlert";
import BookingCard from "@/components/BookingCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const FacilitiesDetailsPage = async ({ params }) => {
  const { id } = await params;
  const {token }= await auth.api.getToken({
    headers: await headers(),
    
  })


  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${id}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch facility");

  const facility = await res.json();

  const {
    facilityName,
    location,
    pricePerHour,
    timeSlot,
    availableDate,
    imageUrl,
    description,
  } = facility;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mb-4">
        <EditModal facility={facility} />
        <DeleteAlert facility={facility} />
      </div>

      {/* Image */}
      <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100">
        <Image
          src={imageUrl}
          alt={facilityName}
          width={1200}
          height={500}
          className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
        />
      </div>

      {/* Content Card */}
      <div className="mt-8 bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-10">

        {/* Header: Title + Booking */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

          {/* Left Side */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {facilityName}
            </h1>

            <p className="text-gray-500 mt-2">
              📍 {location}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-5">
              <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm">
                🕒 {timeSlot}
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm">
                📅 {new Date(availableDate).toLocaleDateString()}
              </span>

              <span className="bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm">
                💰 {pricePerHour} / hour
              </span>
            </div>
          </div>

          {/* Right Side (Booking Card) */}
          <div className="w-full md:w-[340px]">
            <BookingCard facility={facility} />
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200" />

        {/* Overview */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Overview
          </h2>

          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>

      </div>
    </div>
  );
};

export default FacilitiesDetailsPage;
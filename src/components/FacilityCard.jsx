import Image from "next/image";
import Link from "next/link";

const FacilityCard = ({ facility }) => {
  const {
    facilityName,
    location,
    pricePerHour,
    timeSlot,
    availableDate,
    imageUrl,
  } = facility;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">

      {/* Image */}
      <div className="relative overflow-hidden">
        <Image
          alt={facilityName}
          src={imageUrl}
          width={400}
          height={250}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
          ${pricePerHour}/hr
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">

        <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition">
          {facilityName}
        </h2>

        <p className="text-sm text-gray-500">
          📍 {location}
        </p>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
            🕒 {timeSlot}
          </span>

          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full">
            📅 {new Date(availableDate).toLocaleDateString()}
          </span>
        </div>

        {/* Button (FIXED) */}
        <Link
          href={`/facilities/${facility._id}`}
          className="block w-full mt-2 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-xl font-medium hover:opacity-90 transition"
        >
          Book Now
        </Link>

      </div>
    </div>
  );
};

export default FacilityCard;
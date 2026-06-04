import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import { BookingCancelAlert } from "@/components/BookingCancelAlert";

const MyBookingsPage = async () => {
  const requestHeaders = await headers();

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  const { token } = await auth.api.getToken({
    headers: requestHeaders,
  });

  const user = session?.user;

  if (!user?.id) {
    return (
      <div className="text-center py-20 text-gray-500">
        You are not logged in
      </div>
    );
  }

  let bookings = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/bookings/${user.id}`,
      {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch bookings");
    }

    const data = await res.json();

    bookings = Array.isArray(data)
      ? data
      : Array.isArray(data?.bookings)
      ? data.bookings
      : [];
  } catch (err) {
    console.error("Fetch error:", err);
  }

  if (!bookings.length) {
    return (
      <div className="text-center py-20 text-gray-500">
        No bookings found
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        My Bookings
      </h1>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white border shadow-md hover:shadow-xl transition rounded-3xl overflow-hidden flex flex-col md:flex-row"
          >
            {/* Image */}
            <div className="relative w-full md:w-80 h-64">
              <Image
                src={booking.imageUrl || "/placeholder.jpg"}
                alt={booking.facilityName || "Facility"}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover"
                priority
              />
            </div>

            {/* Content */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {booking.facilityName}
                </h2>

                <p className="text-gray-500 mt-1">
                  📍 {booking.location}
                </p>

                <div className="mt-3">
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    Booking ID: {booking._id}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-gray-600">
                  <p>
                    📅 Date:{" "}
                    <span className="font-medium">
                      {new Date(booking.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </p>

                  <p>
                    ⏰ Time Slot:{" "}
                    <span className="font-medium">
                      {booking.timeSlot}
                    </span>
                  </p>

                  <p>
                    👤 Booked By:{" "}
                    <span className="font-medium">
                      {booking.userName}
                    </span>
                  </p>
                </div>
              </div>

              {/* Price + Status */}
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full font-semibold">
                  💰 ${booking.price} / Hour
                </span>

                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                  ✔ Confirmed
                </span>

                <BookingCancelAlert bookingId={booking._id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookingsPage;
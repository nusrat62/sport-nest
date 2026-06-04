import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import { BookingCancelAlert } from "@/components/BookingCancelAlert";

const MyBookingsPage = async () => {
  const requestHeaders = await headers();

  const session = await auth.api.getSession({
    headers: requestHeaders,
  });

  const userId = session?.user?.id;

  console.log("USER_ID:", userId);

  if (!userId) {
    return (
      <div className="text-center py-20 text-gray-500">
        You are not logged in
      </div>
    );
  }

  // ⚠️ IMPORTANT: token location may vary
  const token =
    session?.session?.accessToken ||
    session?.access_token ||
    session?.token;

  let bookings = [];

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/bookings/me`,
      {
        cache: "no-store",
        headers: {
          authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    bookings = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Fetch error:", err);
  }

  if (bookings.length === 0) {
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
            <div className="relative w-full md:w-80 h-64">
              <Image
                src={booking.imageUrl || "/placeholder.jpg"}
                alt={booking.facilityName || "Facility"}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {booking.facilityName}
                </h2>

                <p className="text-gray-500 mt-1">
                  📍 {booking.location}
                </p>

                <p className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full inline-block mt-2">
                  Booking ID: {booking._id}
                </p>

                <div className="mt-4 space-y-2 text-gray-600">
                  <p>
                    📅 Date:{" "}
                    <span className="font-medium">
                      {new Date(booking.date).toLocaleDateString()}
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
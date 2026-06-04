"use client";
import {toast} from "sonner";
import { authClient } from "@/lib/auth-client";
import { Card, Button, Label } from "@heroui/react";
import { useState } from "react";

const BookingCard = ({ facility }) => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user ?? null;

  const [departureDate, setDepartureDate] = useState("");
  const [loading, setLoading] = useState(false);

  const { imageUrl, price, facilityName, _id, location, timeSlot } = facility;

  const handleBooking = async () => {
    console.log("user:", user);
    console.log("date:", departureDate);

    if (isPending) {
      console.log("User loading...");
      return;
    }

    if (!user) {
      console.log("User missing");
      return;
    }

    if (!departureDate) {
      console.log("Date missing");
      return;
    }

    try {
      setLoading(true);

      const bookingData = {
        userId: user?._id || user?.id,
        userImage: user?.image,
        userName: user?.name,
        date: departureDate, 
        facilityId: _id,
        facilityName,
        price,
        imageUrl,
        timeSlot,
        location,
      };

    const {data:tokenData} = await authClient.token();
    console.log(tokenData);
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      toast.success("Booking successful!", {
  position: "top-center",
  style: {
    background: "#16a34a",
    color: "white",
    border: "none",
  },
});

      if (!res.ok) {
        throw new Error(data.message || "Booking failed");
      }

      console.log("Booking success:", data);
    } catch (error) {
      console.error("Booking failed:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="rounded-3xl border border-gray-100 shadow-xl bg-white p-6">

      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-cyan-500">
          Instant Booking
        </h3>
        <p className="text-sm text-cyan-500 mt-1">
          Reserve your facility in just a few seconds
        </p>
      </div>

      {/* Price */}
      <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 rounded-2xl p-5">
        <p className="text-sm text-cyan-500">Hourly Rate</p>
        <p className="text-3xl font-extrabold text-gray-900 mt-1">
          {price ?? "N/A"} ৳
        </p>
      </div>

      {/* Date */}
      <div className="mt-6">
        <Label className="text-cyan-500 font-medium">
          Select Date
        </Label>

        <input
          type="date"
          className="w-[256px] mt-2 border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
        />
      </div>

      {/* Info */}
      <div className="mt-6 space-y-3 text-sm">

        <div className="flex justify-between items-center bg-cyan-50 px-4 py-3 rounded-xl border border-cyan-100">
          <span className="text-cyan-500">🕒 Time Slot</span>
          <span className="font-medium text-gray-800">
            {timeSlot ?? "N/A"}
          </span>
        </div>

        <div className="flex justify-between items-center bg-cyan-50 px-4 py-3 rounded-xl border border-cyan-100">
          <span className="text-cyan-500">📍 Location</span>
          <span className="font-medium text-gray-800 truncate max-w-[160px]">
            {location ?? "N/A"}
          </span>
        </div>

      </div>

      {/* Button */}
      <Button
        onClick={handleBooking}
        disabled={!user || !departureDate || loading || isPending}
        className="w-full mt-6 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-2xl h-12 shadow-md transition-all disabled:opacity-50"
      >
        {loading ? "Booking..." : "Book Now"}
      </Button>

      {/* Loading text */}
      {isPending && (
        <p className="text-xs text-gray-500 text-center mt-2">
          Loading user...
        </p>
      )}

      {/* Footer */}
      <p className="text-xs text-gray-400 text-center mt-3">
        No hidden charges • Free cancellation before confirmation
      </p>

    </Card>
  );
};

export default BookingCard;
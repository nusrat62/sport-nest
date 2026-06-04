"use client";

import {AlertDialog, Button} from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export function BookingCancelAlert({ bookingId }) {
    const handleCancelBooking = async() => {
        const {data:tokenData} = await authClient.token();
        
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/bookings/${bookingId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${tokenData?.token}`,
            },
            

        });

        const data = await res.json();
        window.location.reload();
    };

  return (
    <AlertDialog>
      <Button variant="danger" className="bg-red-500 text-white hover:bg-red-600">
        Cancel Booking
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Cancel booking permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently cancel <strong>My Awesome Booking</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              
              <Button onClick={handleCancelBooking} variant="danger">
                Cancel Booking
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
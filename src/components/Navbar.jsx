'use client';

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import Image from "next/image";
import { Avatar, Button } from "@heroui/react";

const Navbar = () => {
  const { data: session } = authClient.useSession();

  const user = session?.user;

  const handleSignout = async () => {
    try {
      await authClient.signOut(); 
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/Sportnest.png"
            alt="SportNest Logo"
            width={140}
            height={40}
            priority
            className="h-auto w-auto"
          />
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <li>
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/facilities" className="hover:text-blue-600 transition">
              All Facilities
            </Link>
          </li>

          <li>
            <Link href="/my-bookings" className="hover:text-blue-600 transition">
              My Bookings
            </Link>
          </li>

          <li>
            <Link href="/add-facility" className="hover:text-blue-600 transition">
              Add Facility
            </Link>
          </li>

          <li>
            <Link href="/manage-facilities" className="hover:text-blue-600 transition">
              Manage Facilities
            </Link>
          </li>
        </ul>

        {/* Auth Section */}
        <div className="flex items-center gap-4">

          {/* Profile (optional always visible) */}
          <Link
            href="/profile"
            className="text-sm font-medium text-gray-700 hover:text-blue-600 transition hidden sm:block"
          >
            Profile
          </Link>

          {user ? (
            <>
              {/* Avatar */}
              <div className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100 transition">
                <Avatar className="h-8 w-8">
                  <Avatar.Image referrerPolicy="no-referrer" alt={user?.name} src={user?.image}/>
                  <Avatar.Fallback>
                    {user?.name?.charAt(0)}
                  </Avatar.Fallback>
                </Avatar>

                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                  {user?.name}
                </span>
              </div>

              {/* Logout */}
              <Button
                onClick={handleSignout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition text-sm font-medium"
              >
                Login
              </Link>

              {/* Signup */}
              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-sm font-medium"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
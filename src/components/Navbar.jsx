"use client";
import { authClient } from '@/app/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CgProfile } from 'react-icons/cg';
import { toast } from 'react-toastify';

const Navbar = () => {


  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async ()=>{
    await authClient.signOut({
      callbackURL: "/",
    });
    toast.info("Logged out successfully!");
  }
    return (
      <div>
        <div className="grid  grid-cols-3 items-center p-4">
          <ul className="flex justify-between gap-5 text-[16px] font-medium ">
            <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
              <Link href="/">Home</Link>
            </li>
            <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
              <Link href={"/destinations"}>Destinations</Link>
            </li>
            <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
              <Link href={"/my-booking"}>My Bookings</Link>
            </li>
            <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
              <Link href={"/admin"}>Admin</Link>
            </li>
            <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
              <Link href={"/add-destination"}>Add Destinations</Link>
            </li>
          </ul>

          <div className=" flex justify-center">
            <Image
              className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300"
              src="/assets/Wanderlast.png"
              alt="Logo"
              width={150}
              height={100}
            />
          </div>
          <div>
            <ul className=" flex items-center justify-end gap-8 text-[16px] font-medium">
              <li className="flex justify-betwee gap-2  items-center ">
                <Avatar className="border-2  border-white hover:border-blue-400 cursor-pointer duration-300">
                  <Avatar.Image alt="John Doe" src={user?.image} />
                  <Avatar.Fallback>
                    {user?.name?.charAt(0) || (<CgProfile />)}
                  </Avatar.Fallback>
                </Avatar>
                <Link className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300" href={"/profile"}>
                  Profile
                </Link>
              </li>
              {user ? (
                <>
                  <li>
                    <Button onClick={handleLogout} className="rounded-none" variant="danger">
                      Logout
                    </Button>
                  </li>
                </>
              ) : (
                <>
                  <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
                    <Link href={"/login"}>Login</Link>
                  </li>
                  <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
                    <Link href={"/signup"}>Sign Up</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    );
};

export default Navbar;
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CgProfile } from 'react-icons/cg';

const Navbar = () => {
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
              <Link href={"/my-bookings"}>My Bookings</Link>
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
              <li className="flex justify-betwee gap-1  items-center border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
                <CgProfile className="text-xl font-normal " />
                <Link href={"/profile"}>Profile</Link>
              </li>
              <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
                <Link href={"/login"}>Login</Link>
              </li>
              <li className="border-b-2 border-white hover:border-blue-400 hover:text-blue-500 transition duration-300">
                <Link href={"/sign-up"}>Sign Up</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
};

export default Navbar;
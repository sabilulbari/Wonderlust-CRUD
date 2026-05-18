// 'use client';
import { TravelDetailsData } from "@/app/lib/data";
import BookingCard from "@/components/BookingCard";
import { DeleteDialogue } from "@/components/DeleteDialogue";
import { EditButton } from "@/components/EditButton";
import { Card, DateField, Label } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { PiMapPinLine } from "react-icons/pi";
import { SlCalender } from "react-icons/sl";
import { TiTick } from "react-icons/ti";

const TravelDetails = async ({ params }) => {
  const { id } = await params;
  const data = await TravelDetailsData(id);
  const { imageUrl, destinationName, country, category, price, duration, departureDate, description } = data;
  return (
    <div className="container mx-auto space-y-4 mt-10">
      {/* left side */}
      <div className="flex justify-between">
        <Link href="/destinations" className="flex text-xl text-gray-500 items-center gap-2 cursor-pointer hover:text-blue-400 duration-300">
          <IoIosArrowRoundBack /> <h3>Back to Destinations</h3>
        </Link>

        {/* Button */}
        <div className="flex gap-2">
          <EditButton data={data} />

          <DeleteDialogue data={data} />
        </div>
      </div>
      <div className="space-y-4">
        {/* image */}
        <div>
          <Image className=" w-full h-200 relative" src={imageUrl} alt={destinationName} height={200} width={1000} />
        </div>

        <hr className="text-gray-300" />
        {/* Details heading */}

        <div>
          <div className=" flex text-[14px]  gap-1 text-gray-500 mt-2">
            <PiMapPinLine />
            <p>{country}</p>
          </div>
          {/* Destination Name */}
          <div className="flex items-center gap-6 justify-between space-y-3">
            <div className="space-y-4 ">
              <div>
                <h2 className="text-[35px]">{destinationName}</h2>
                <p className="flex gap-1 ">
                  <SlCalender />
                  <span>{duration}</span>
                </p>
              </div>
              <div>
                <h3 className="text-[24px]">Overview</h3>
                <p className="text-gray-500">{description} Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero, sunt!voluptatibus vero harum perspiciatis!</p>
              </div>
              <div>
                <h3 className="text-[24px]">Highlights</h3>
                <p className="text-gray-500">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam aperiam mollitia, cupiditate, voluptas, fugiat vel. Consequatur!
                </p>
                <ul className="mt-2">
                  <li className="flex gap-1">
                    <TiTick className="text-[#15A1BF]" />
                    Free cancellation up to 24 hours before departure
                  </li>
                  <li className="flex gap-1">
                    <TiTick className="text-[#15A1BF]" />
                    24/7 customer support
                  </li>
                  <li className="flex gap-1">
                    <TiTick className="text-[#15A1BF]" />
                    Secure payment options
                  </li>
                </ul>
              </div>
            </div>
            {/* pricing and booking Card */}
            <div>
              <BookingCard price={price} data={data} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelDetails;

import { TravelDetailsData } from "@/app/lib/data";
import { Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { PiMapPinLine } from "react-icons/pi";
import { RiDeleteBin6Line, RiEdit2Line } from "react-icons/ri";
import { SlCalender } from "react-icons/sl";
import { TiTick } from "react-icons/ti";

const TravelDetails = async ({ params }) => {
  const { id } = await params;
  console.log(id);
  const data = await TravelDetailsData(id);
  const { imageUrl, destinationName, country, category, price, duration, departureDate, description } = data;
  console.log(data);
  return (
    <div className="container mx-auto space-y-4 mt-10">
      {/* left side */}
      <div className="flex justify-between">
        <Link href="/destinations" className="flex text-xl text-gray-500 items-center gap-2 cursor-pointer hover:text-blue-400">
          <IoIosArrowRoundBack /> <h3>Back to Destinations</h3>
        </Link>

        {/* Button */}
        <div className="flex gap-2">
          <button className="border flex items-center justify-center gap-1 px-4 py-2  border-blue-300 hover:bg-blue-50 text-blue-400 duration-300">
            <span>
              <RiEdit2Line />
            </span>
            <p>Edit</p>
          </button>
          <button className="border flex items-center justify-center gap-1 px-4 py-2  border-red-300 hover:bg-red-50 text-red-400 duration-300">
            <span>
              <RiDeleteBin6Line />
            </span>
            <p>Cancle</p>
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {/* image */}
        <div>
          <Image className=" w-full h-[800px] relative" src={imageUrl} alt={destinationName} height={200} width={1000} />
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
            {/* pricing and booking */}
            <div>
              <Card className="shadow-lg p-6 rounded-lg">
                <div>
                  <p className="text-gray-400">Starting from</p>
                  <h3 className="text-[#15A1BF] text-2xl font-medium">$ {price}</h3>
                  <p className="text-gray-400">per person</p>
                </div>
                <div className="my-4 p-2 bg-gray-100 text-center rounded-md">
                  <h2>05/15/2026</h2>
                </div>
                <div className="space-y-2">
                  <button className="bg-[#15A1BF] text-white px-4 py-4 rounded hover:bg-[#0c6a80] duration-200 w-full cursor-pointer">Book Now</button>
                  <ul>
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
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelDetails;

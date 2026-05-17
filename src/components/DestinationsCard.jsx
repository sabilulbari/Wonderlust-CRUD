 import Image from "next/image";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import { PiMapPinLine } from "react-icons/pi";
import { SlCalender } from "react-icons/sl";

const DestinationsCard = ({ destinations }) => {
  const { _id, destinationName, country, price, duration, imageUrl } = destinations;
  return (
    <div>
      <div>
        <Image src={imageUrl} alt={destinationName} width={400} height={300} className="w-full h-48 object-cover rounded-lg" />
      </div>
      <div className="p-2">
        <div className=" flex text-[14px]  gap-1 text-gray-500 mt-2">
          <PiMapPinLine />
          <p>{country}</p>
        </div>
        <div className="flex items-center gap-4 justify-between space-y-3">
          <div className="space-y-1">
            <h2 className="text-[20px]">{destinationName}</h2>
            <p className="flex gap-1  text-gray-500">
              <SlCalender />
              <span>{duration}</span>
            </p>
          </div>
          <div>
            <h3 className="flex items-baseline text-[20px] font-semibold gap-1">
              ${price}/ <span className="text-[14px] text-gray-500">Person</span>
            </h3>
          </div>
        </div>
        <Link href={`/destinations/${_id}`} className="flex items-center gap-1 text-blue-500 mt-4">
        <button className="mt-4 hover:bg-white border-b-3 hover:border-b-blue-400 flex gap-1 cursor-pointer hover:text-blue-400 items-center text-[16px] font-medium text-gray-500 duration-300">
          Book Now <MdArrowOutward />
        </button>
        </Link>
      </div>
    </div>
  );
};

export default DestinationsCard;

"use client";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { BiCalendarWeek } from 'react-icons/bi';
import { FaEye } from 'react-icons/fa';
import { LuMapPin } from 'react-icons/lu';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { toast } from 'react-toastify';

const Mybooking = ({ booking }) => {

const router = useRouter()

  const handleDelete = async () => {
    const res = await fetch(`http://localhost:5000/booking/${booking._id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const response = await res.json();
    if (response.deletedCount > 0) {
      toast.success("Booking deleted successfully!");
      router.refresh();
    } else {
      toast.error("Failed to delete the booking. Please try again.");
    }
  };

  return (
    <div className="flex gap-4 border p-4 mb-4 ">
      {/* image */}
      <div>
        <Image src={booking.destinationImage} alt={booking.title} width={300} height={200} />
      </div>
      {/* booking details */}
      <div className="flex justify-between  w-full ">
        <div className="space-y-3">
          <div>
            <p className="w-20 bg-green-50 rounded-full p-1 text-center text-green-600 text-[12px]">Confirmed</p>
            <h2 className="text-[24px] font-medium">{booking.destinationName}</h2>
          </div>
          <div>
            <p className="text-gray-600 flex items-center gap-2">
              <BiCalendarWeek /> Departure: {booking.destinatoinDepartureDate}
            </p>
            <p className="text-gray-600 flex items-center gap-2">
              <LuMapPin /> Country: {booking.destinationCountry}
            </p>
          </div>
          <h3 className="text-[24px] text-[#1A9DC1] font-medium">${booking.destinationPrice}</h3>
        </div>
        <div className="">
          <div className="flex justify-baseline items-baseline gap-2">
            <button onClick={handleDelete} className="border border-red-500 text-red-500 p-2  flex items-center gap-2 cursor-pointer hover:bg-red-50">
              <RiDeleteBin6Line />
              cancel
            </button>
            <button className="bg-[#1A9DC1] text-white p-2 flex items-center gap-2 cursor-pointer hover:bg-[#1A9DC1]/90">
              <FaEye />
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mybooking;
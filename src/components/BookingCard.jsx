"use client";
import { authClient } from "@/app/lib/auth-client";
import { Card, DateField, Label } from "@heroui/react";
import React, { useState } from "react";
import { TiTick } from "react-icons/ti";
import { toast } from "react-toastify";

const BookingCard = ({price, data }) => {

    // card date state
  const [cardDate, setCardDate] = useState();
  const date = new Date(cardDate);

    // user information
  const { data: session } = authClient.useSession();
    const user = session?.user;
  
    // travelDestinations Details
  const { _id,imageUrl, destinationName, country, category, duration, departureDate, description } = data;

  const handleBooking = async () =>{
    const bookingData = {
        userId: user?.id,
        userName: user?.name,
        userEmail: user?.email,
        userImage: user?.image,
        destinationId: _id,
        destinationName: destinationName,
        destinationImage: imageUrl,
        destinationCountry: country,
        destinationCategory: category,
        destinationPrice: price,
        destinationDuration: duration,
        DepartureDate: date,
        destinatoinDepartureDate: departureDate,
    }

    const res = await fetch("http://localhost:5000/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bookingData)
    });
    const data = await res.json();
    if(data.acknowledged){
      toast.success("Booking successful!");
    }else{
      toast.error("Booking failed. Please try again.");
    }
  };

  return (
    <div>
      <Card className="shadow-lg p-6 rounded-lg">
        <div>
          <p className="text-gray-400">Starting from</p>
          <h3 className="text-[#15A1BF] text-2xl font-medium">$ {price}</h3>
          <p className="text-gray-400">per person</p>
        </div>
        <div>
          <DateField onChange={setCardDate} className="my-4 p-2 " name="date">
            <Label htmlFor="date" className="text-gray-500 mt-4">
              Select Departure Date
            </Label>
            <DateField.Group>
              <DateField.Input className={"w-full bg-gray-100 text-center "} required>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
            </DateField.Group>
          </DateField>
        </div>
        <div className="space-y-2">
          <button onClick={handleBooking} className="bg-[#15A1BF] text-white px-4 py-4 rounded hover:bg-[#0c6a80] duration-200 w-full cursor-pointer">
            Book Now
          </button>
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
  );
  };
export default BookingCard;

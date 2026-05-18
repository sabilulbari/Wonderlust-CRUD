import { headers } from 'next/headers';
import { auth } from '../lib/auth';
import { BookingDetailsData } from '../lib/data';
import Mybooking from '@/components/Mybooking';

const MyBooking =  async () => {

    const { user } = await auth.api.getSession({
      headers: await headers(),
    });

    const booked = await BookingDetailsData(user.id); 
    console.log(booked);


    return (
      <div className="container mx-auto mt-10">
        <div className='py-10 space-y-4'>
          <h1 className='text-5xl font-medium'>My Bookings</h1>
          <p>Manage and view your upcoming travel plans</p>
        </div>
        <div>
          {booked.map((booking) => (
            <Mybooking key={booking._id} booking={booking}></Mybooking>
          ))}
        </div>
      </div>
    );
};

export default MyBooking;
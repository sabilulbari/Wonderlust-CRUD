import React from 'react';
import { DestinationsData } from '../lib/data';
import DestinationsCard from '@/components/DestinationsCard';

const DestinationsPage = async () =>{

    const destinationData = await DestinationsData();
    console.log(destinationData);

    return (
      <div className='container mx-auto mt-10'>
        <div className=" mb-10">
          <h2 className='text-[40px]'>Exoplore All Destinations</h2>
          <p>Find your perfect travel experience from curated collection</p>
        </div>
        <div className='grid grid-cols-3 xl:grid-cols-4 gap-4'>
          {destinationData.map((destinations) => (
            <DestinationsCard destinations={destinations} key={destinations._id}></DestinationsCard>
          ))}
        </div>
      </div>
    );
};

export default DestinationsPage
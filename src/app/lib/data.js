export const DestinationsData = async() =>{
    const res = await fetch("http://localhost:5000/destinations");
    const data = await res.json()
    return data ;
}

export const TravelDetailsData = async(id) =>{
    const res = await fetch(`http://localhost:5000/destinations/${id}`);
    const data = await res.json()
    return data ;
}


export const BookingDetailsData = async (id) => {
  const res = await fetch(`http://localhost:5000/booking/${id}`);
  const data = await res.json();
  return data;
};

import React from 'react';
import { FaStarHalfStroke } from 'react-icons/fa6';


const Hotel = ({hotel}) => {
    const {title,guests,bedrooms,beds,baths,amenities,cancellation,rating,reviews,totalPrice}=hotel
  
    return (
        <div className='grid grid-cols-12'>
            <div className='col-span-8 flex gap-3'>
            <div className=' max-w-53 my-2 '>
                <img  src={hotel.image} alt="" /></div>
                <div>
                    <h1 className='font-semibold '>{title}</h1>
                   <div className='flex text-sm text-gray-500 gap-1 items-center text-start my-2'>
                    <p>{guests} guests</p>
                    <p>{bedrooms} bedrooms</p>
                    <p>{beds} beds</p>
                    <p>{baths} baths</p>
                   </div>
                   <div className='flex items-center gap-2 text-sm text-gray-500'>
                    {
                    amenities.map(amenity=><p>{amenity}</p>)
                    }
                   </div>
                   <p className='text-sm my-2 text-gray-500 text-start'>{cancellation}</p>
                   <div className='text-sm text-start text- flex gap-6'><div className='flex'><p className='flex gap-1 items-center'><FaStarHalfStroke fill='#FFAF38' size={18} />{rating}</p>({reviews})</div> <
                   p>${totalPrice}/night</p></div>

                </div>
                </div>
            <div className='col-span-4'>
                

            </div>
        </div>
    );
};

export default Hotel;
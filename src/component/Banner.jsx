import React, { use } from 'react';
import { PlaceContext } from './Context';
import Place from './Place';
import { FaArrowRightLong } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';

const Banner = ({id}) => {
    const {places}=use(PlaceContext)
  const activateId=id ? id : 1 
    const clickedPlace=places.find(place=>place.id==activateId)
    // console.log(places,clickedPlace)


    return (
        <div className='grid grid-cols-12 w-10/12 mx-auto min-h-screen  mt-20 z-20'>
         <div className='col-span-5 text-start'>
      <h1 className='text-5xl font-bold'>{clickedPlace.name}</h1>
      <p className='my-3'>{clickedPlace?.description?.length>150? <>
     { clickedPlace.description.slice(0,150)+'...' }
      </>:clickedPlace.description} </p>
      <NavLink to={id ? `/place/${id}` : `/place/1`} className='btn w-1/4 btn-primary p-2 rounded-sm flex gap-1 items-center text-black'>Booking<FaArrowRightLong /></NavLink>

         </div>
         <div className='col-span-7 carousel rounded-box space-x-3'>
          {
           places.map(place=><Place place={place}></Place>) 
          }

          
         </div>
          
        </div>
    );
};

export default Banner;
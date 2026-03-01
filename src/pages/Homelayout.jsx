import React, { useState } from 'react';
import Navbar from '../component/Navbar';
import { Outlet, useLoaderData } from 'react-router-dom';
import { PlaceContext } from '../component/Context';


const Homelayout = () => {
 
    const [clickedPlace,setClickedPlace]=useState(null)
    const handleClickedPlace=(Destination)=>{
      setClickedPlace(Destination)
    }
    const places=useLoaderData()
    // console.log(places)
    
   const placeDetails={
    places,
    handleClickedPlace,clickedPlace
   }
    return (
        <div className='home-css relative'>
            <div className='absolute inset-0 bg-black opacity-50 z-10'></div>
            <Navbar></Navbar>
            <PlaceContext.Provider value={placeDetails}>
                <Outlet></Outlet>
            </PlaceContext.Provider>
        </div>
    );
};

export default Homelayout;
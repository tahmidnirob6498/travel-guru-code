import React, { use } from 'react';
import { PlaceContext } from './Context';
import { NavLink } from 'react-router-dom';

const Place = ({place}) => {
    const {handleClickedPlace}=use(PlaceContext)
    const handlePlace=()=>{
      handleClickedPlace(place)
    }
    return (
        
  <NavLink to={`/home/${place.id}`} className=" carousel-item w-[200px] h-[320px] flex flex-col relative" onClick={handlePlace}>
    <img
      src={place.mainImage} className='img-item' />
      <p className='absolute bottom-10 left-5 text-2xl font-semibold'>{place.name}</p>
  </NavLink>

    );
};

export default Place;
import React, { use } from 'react';
import { PlaceContext } from '../component/Context';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addData } from '../component/storedData/storedData';

const PlaceDetails = () => {
    const {places}=use(PlaceContext)
    const {id}=useParams()
    const navigate=useNavigate()
    const {name,description}=places.find(place=>place.id==id)
    // console.log(name,description)
    const handleData=(e)=>{
      e.preventDefault()
      const fromDate=e.target.fromDate.value
      const toDate=e.target.toDate.value
      const date={
        fromDate,
        toDate
      }
      addData(date)
      // console.log(fromDate,toDate)
      // console.log('Hi')
      navigate(`/booking/${id}`)
      
    }
    return (
        <div className='absolute text-white z-20 grid grid-cols-12 top-30 left-1/13  mx-auto'>
          <div className='col-span-5'>
           <h1 className='text-5xl font-bold'>{name}</h1> 
           <p>{description}</p>
           <button onClick={()=>navigate(-1)} className='btn btn-primary text-black mt-2 w-1/4'>Back</button>
          </div >
          <div className='col-span-7 flex justify-end mr-10'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body p-0 text-black">
        <form onSubmit={handleData} className="fieldset">
          <label className="label">Origin</label>
          <input type="text" className="input" placeholder="Origin"  />
          <label className="label">Destination</label>
          <input type="text" className="input" placeholder="Destination" defaultValue={`${name}`} />
        <label  className='label'>From</label>
          <input name='fromDate' type="date" className="input" />
          <label className='label'>To</label>
          <input name='toDate' type="date" className="input" />
          <button type='submit' className=" btn btn-primary mt-4 text-white">Start Booking</button>
        </form>
      </div>
    </div>
            
            </div>  
        </div>
    );
};

export default PlaceDetails;
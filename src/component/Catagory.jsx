import React from 'react';
import Banner from './Banner';
import { useParams } from 'react-router-dom';

const Catagory = () => {
    const {id}=useParams()
    // console.log(id)
    return (
        <div className='absolute z-20 w-full top-24 text-white'>
            <Banner id={id}></Banner>
        </div>
    );
};

export default Catagory;
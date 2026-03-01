import React, { use} from 'react';
import AuthContext from '../component/createContext';
import { Link, useLoaderData, useParams } from 'react-router-dom';
import Hotel from '../component/Hotel';
import { getItem } from '../component/storedData/storedData';

 const datasPromise=fetch('/place.json').then(res=>res.json())
const BookHome = () => {  
  const datas=use(datasPromise)
//  console.log(datas)
  const {user,Logout}=use(AuthContext)
  const hotels=useLoaderData()
   const {id}=useParams()
  // console.log(hotels)
  // console.log(user)
    const {dataObj}=getItem()
    console.log(dataObj.fromDate)
   
  const selectedPlace=datas.find(data=>data.id==id)
  // console.log(selectedPlace)
    const link=<>
        
    <li><a>News</a></li>
        <li>
          <a>Destination</a> 
        </li>
        <li><a>Blog</a></li>
        
    <li><a>Contact</a></li>
    <li className='pl-5 text-primary font-bold'>{user? user.displayName : ''} </li>
    </>
  const handleLogout=()=>{
     Logout()
    .then(()=>console.log('successfully signOut'))
    .catch(err=>console.log(err))
  }
    return (
        <div>
            <div className=' text-black mx-auto w-11/12 left-1/13 my-2 border border-white'>
        <div className="navbar  shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {link}
        
      </ul>
    </div>
    <img className='w-24 invert brightness-0'src='../../assets/logo.png' alt="" />
  </div>
 

  <div className="navbar-center hidden lg:flex">
    <ul className="menu flex items-center menu-horizontal px-1">
     {link}
    </ul>
  </div>
  <div className="navbar-end">
    <li  className="btn bg-yellow-500 text-black">
    {user? <p onClick={handleLogout}>Logout</p>: <Link to='/login'>Login</Link>}</li>
  </div>
</div>    
        </div>
        <div className='w-11/12 mx-auto'>
          <small className=' block text-start mt-5 text-gray-600'>{dataObj.fromDate} to {dataObj.toDate}</small>
            <h1 className='text-2xl font-bold text-start mb-5'>Stay In {selectedPlace.name}</h1>
            {
                hotels.map(hotel=><Hotel key={hotel.id} hotel={hotel}></Hotel>)
            }
        </div>
        </div>
    );
};

export default BookHome;
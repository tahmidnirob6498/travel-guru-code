import React, { use } from 'react';
import AuthContext from './createContext';
import { Link } from 'react-router-dom';



const Navbar = () => {
  const {user,Logout}=use(AuthContext)
  // console.log(user)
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
        <div className='absolute z-20 text-white w-10/12 left-1/13 my-2 '>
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
    );
};

export default Navbar;
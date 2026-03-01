import React, { use, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthContext from '../component/createContext';
import { useRef } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from './firebase-config';

const Login = () => {
    const [err,setErr]=useState('')
    const  [checked,setChecked]=useState(false)
    const inputRef=useRef()
    const navigate=useNavigate()
    const {signIn,resetPassword}=use(AuthContext)
    const location=useLocation()
    
    const handleResetPass=()=>{
        
        const email=inputRef.current.value
        // console.log(email)
        if(!email){
            alert('Input Your Email')
            return
        }
        
        
        resetPassword(email)
        .then(()=>alert('Sent email on your gmail for resetting passaword'))
        .catch(err=>setErr(err.code))
    }
    const handleLogin=e=>{
        e.preventDefault()
        
        const email=e.target.email.value
        const password=e.target.password.value

        signIn(email,password)
        .then(()=>navigate(location.state ?location.state :'/' ))
        .catch(err=>setErr(err.code))
    }
    const handlechecked=()=>{
           setChecked(!checked)
    }
       const handleGoogle=()=>{
        const provider = new GoogleAuthProvider()
        signInWithPopup(auth,provider)
        .then(()=>{
          navigate()
          
        } )
        .catch(err=>setErr(err.code))
       }
    return (
        <div>
         <div className="card bg-base-100 w-full my-auto mt-15 mx-auto max-w-sm shrink-0 border shadow-2xl">
      <div className="card-body p-0">
        <form onSubmit={handleLogin} className="fieldset">
          <label className="label">Email</label>
          <input type="email" ref={inputRef} name='email' className="input" placeholder="Email" required />
          <label className="label">Password</label>
          <input type={checked ? 'text' : 'password'} name='password' className="input" placeholder="Password" required />
          <div className='flex justify-between items-center'>
            <fieldset className="fieldset bg-base-100  rounded-box ">
  <label className="label">
    <input type="checkbox" onChange={handlechecked} className="checkbox" />
    Remember me
  </label>
</fieldset>
            <Link onClick={handleResetPass} className="link text-primary link-hover">Forgot password?</Link>

            </div>
          <button className="btn btn-primary mt-4">Login</button>
          <p>Don't have an account?<Link to='/signup' className='link link-hover text-primary'>Create an account</Link></p>
        </form>
      </div>
    </div>
    <p className='text-red-600'>{err}</p>
    <div className='divider w-64 divider-primary mx-auto text-center '>Or</div>
   <button className="btn btn-outline btn-secondary" onClick={handleGoogle}><FcGoogle />Login with google</button>
    </div>
    );
};

export default Login;
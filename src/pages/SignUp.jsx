
import React, { useState } from 'react';
import { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../component/createContext';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from './firebase-config';

const SignUp = () => {
    const [err,setErr]=useState('')
  
    const {signUp,emailVarified,updateProfileData}=use(AuthContext)
    const navigate=useNavigate()
   const handleSignUp=e=>{
     e.preventDefault()
     setErr('')
     
    const email=e.target.email.value
    const password=e.target.password.value
    const surePassword=e.target.surePassword.value
    const firstName=e.target.firstName.value
    const lastName=e.target.lastName.value
    const name= `${firstName} ${lastName}`
    

    if(password.length<8){
     setErr('Password must be 8 charecter')
     return
    }
   else if(password !==surePassword){
       setErr('SurePassword is not matched')
       return
    }
   signUp(email,password)
    .then(()=>{
      emailVarified()
      .then(()=>{
        alert('Verification Email Sent')
        updateProfileData({displayName:name})
        .then(()=>console.log('user updated'))
        .catch(err=>setErr(err.code))
         navigate('/')
      })

    })
        .catch(err=>setErr(err.code))
   }
   const handleGoogle=()=>{
    const provider = new GoogleAuthProvider()
    signInWithPopup(auth,provider)
    .then(user=>console.log(user))
    .catch(err=>setErr(err.code))
   }
    return (
             <div>
         <div className="px-7 py-3 bg-base-100 max-h-3/4 w-full my-auto  mx-auto max-w-sm shrink-0 border shadow-2xl">
      <div className="card-body p-0">
        <form onSubmit={handleSignUp} className="fieldset">
            <h1 className='text-xl font-bold'>Create an account</h1>
             <label className="label">First Name</label>
          <input type="text" name='firstName' className="input" placeholder="First Name" />
          <label className="label">Last Name</label>
          <input type="text"  name='lastName' className="input" placeholder="Last Name" />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <label className="label">Password</label>
          <input type="password" name='surePassword' className="input" placeholder="Password" />
          <div className='flex justify-between items-center'>
            </div>
          <button className="btn btn-primary mt-4">Create account</button>
          <p>Already have an account?<Link to='/login' className='link link-hover text-primary'>Login</Link></p>
        </form>
      </div>
    </div>
    <p className='text-red-600'>{err}</p>
    <div className='divider w-64 divider-primary mx-auto text-center '>Or</div>
   <button onClick={handleGoogle} className="btn btn-outline btn-secondary"><FcGoogle />Login with google</button>
    </div>
    );
};

export default SignUp;
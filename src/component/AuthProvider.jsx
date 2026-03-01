import React, { useEffect, useState } from 'react';
import AuthContext from './createContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../pages/firebase-config';

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)
    // const name='nirob'
    // const wife='maya'
    // const data={
    //     name,
    //     wife
    // }
    const signIn=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const signUp=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const resetPassword=(email)=>{
        setLoading(true)
        return sendPasswordResetEmail(auth,email)

    }
    const emailVarified=()=>{
        return sendEmailVerification(auth.currentUser)
    }
    const updateProfileData=(obj)=>{
        return updateProfile(auth.currentUser,obj)
    }
    const Logout=()=>{
       return signOut(auth) 
    }
  useEffect(()=>{
    
    const unsubscribe=onAuthStateChanged(auth,(user)=>{
       
        // console.log(user)
        setUser(user)
         setLoading(false)
    })
return ()=>{
    unsubscribe()
}


  },[])
    const data={
        signIn,
        signUp,
        resetPassword,
        user,
        emailVarified,
        updateProfileData,
        Logout,
        loading
    }
    return (
        <div>
        <AuthContext value={data}>   
        {children}    
        </AuthContext>    
        </div>
    );
};

export default AuthProvider;
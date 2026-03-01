import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';

import Homelayout from './Homelayout';
import Home from '../component/Home';
import Catagory from '../component/Catagory';
import PlaceDetails from './PlaceDetails';
import Login from './Login';
import SignUp from './SignUp';
import BookHome from './BookHome';
import PrivateRoute from './PrivateRoute';
import Loading from '../component/Loading';

   export const router=createBrowserRouter([
        {
          path:'/',
          Component:Homelayout,
          loader:async()=>{
           const res=await fetch('/place.json')
           return res.json()
          },
          hydrateFallbackElement:<Loading></Loading>,
          
          children:[
            {
                index:true,
                Component:Home
            },
            {
              path:'home/:id',
              Component:Catagory
            },
            {
              path:'place/:id',
              element:<PrivateRoute>
                <PlaceDetails></PlaceDetails>
              </PrivateRoute>
            }
          ]
        },
        {
          path:'/login',
          Component:Login
        },
        {
          path:'/signup',
          Component:SignUp
        },
        {
          path:'booking/:id',
          element:<PrivateRoute>
            <BookHome></BookHome>
          </PrivateRoute>,
          loader:async()=>{
           const res=await fetch('/hotel.json')
           return await res.json()
          },
          hydrateFallbackElement:<Loading></Loading>
        }
    ])

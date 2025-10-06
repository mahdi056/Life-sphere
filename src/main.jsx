import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Root from './Components/Root';
import Home from './Components/Home';
import Models from './Components/Models';
import Heart from './Components/Heart';
import Movie from './Components/Movie';
import Crime from './Components/Crime';
import Start from './Components/Start';
import Register from './Components/Register';
import Login from './Components/Login';
import AuthProvider from './Components/Provider/AuthProvider';
import About from './Components/About';
import AddBlog from './Components/Addblog';
import Blog from './Components/Blog';
import Dashboard from './Components/Dashboard';
import Profile from './Components/Profile';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
      
      {
        path: '/models',
        element: <Models></Models>
      },
      {
        path: '/heart',
        element: <Heart></Heart>
      },
      {
        path: '/movies',
        element: <Movie></Movie>
      },
      {
        path: '/crime',
        element: <Crime></Crime>
      },
      {
        path: '/start',
        element: <Start></Start>
      },
      {
        path: '/register',
        element: <Register></Register>
      },
      {
        path: '/login',
        element: <Login></Login>
      },
      {
        path: '/about',
        element: <About></About>
      },
      
        
      {
        path: '/blogs',
        element: <Blog></Blog>
      },
      
    ],
    
  },
  {
        path: '/dashboard',
        element: <Dashboard></Dashboard>,
        children: [
          {
            index: true,
            element: <Profile></Profile>

          },
          {
            path: '/dashboard/profile',
            element: <Profile></Profile>
          },
          {
            path: '/dashboard/addblog',
            element: <AddBlog></AddBlog>
          }
        ]
      }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>

      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)

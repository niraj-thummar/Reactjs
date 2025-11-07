import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Navbar from './pages/Navbar';
import './pages/Navbar.css';
import Params from './pages/Params';
import Package from './pages/Package';
import Salary from './pages/Salary';

const router = createBrowserRouter(
  [
    {
      path: '/Home',
      element: 
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path: '/About',
      element:
       <div>
        <Navbar/>
        <About/>
      </div>,

      children :[
        {
          path:'Package',
          element:
          <div>
           <Package/>
          </div>
        },
        {
          path:'Salary',
          element:
          <div>
           <Salary/>
          </div>
        }
      ]
    },
    {
      path: '/:id',
      element:
       <div>
        <Navbar/>
        <Params/>
      </div>
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Layout from "./Layout"
import Home from "./assets/Home"
import About from "./assets/About"
import Contact from "./assets/Contact"

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
         <Routes >
          <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
          </Route>
         </Routes>
     </BrowserRouter>
  </StrictMode>
)

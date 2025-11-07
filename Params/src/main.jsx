import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import StuDetail from './Components/StuDetail';
import List from './Components/List';
import FormMake from './Components/FormMake';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/student" element={<List />} />
        <Route path="/stu/:ele" element={<StuDetail />} />
        <Route path='/form' element={<FormMake/>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StudentList from './StudentList'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentForm from './StudentForm'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/form" element={<StudentForm />} />
        <Route path="/form/:id" element={<StudentForm />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

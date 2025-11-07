import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import InputField from './InputField'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InputField/>
  </StrictMode>,
)

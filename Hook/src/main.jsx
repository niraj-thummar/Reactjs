import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Counter from './assets/Counter'
import Fatch from './assets/Fatch'
import WindowSize from './assets/WindowSize'


createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/* <Counter/> */}
     {/* <Fatch/> */}
     <WindowSize/>
  </StrictMode>,
)

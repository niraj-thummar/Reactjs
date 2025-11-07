import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import StudentTable from './StudentTable.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      
          <StudentTable/>
        
  </StrictMode>
)

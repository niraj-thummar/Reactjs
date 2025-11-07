import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Button } from './assets/componant/Events'
import './assets/componant/Button.css'
import Array from './assets/componant/Array';
import btn from './assets/componant/ButtonCss.module.css';


const arr = [1,2,3,4,5,6];
const newArr = arr.map((value)=>{
  return value * 2;
});


console.log(newArr);
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Button id={btn.Button}/>

     {
      Array.map((value, index)=>{
        return(
          <h3 key={index}>{value}</h3>
        );
      })
     }

  </StrictMode>
) 

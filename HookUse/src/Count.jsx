import React, { useEffect } from 'react'
import { useState } from 'react';

const Count = () => {
    const [count, setCount] = useState(0);
    const [visible, setVisible] = useState(true);
    const [timer, setTimer] = useState(0);

     useEffect(()=>{
          setTimeout(()=>{
            setTimer(timer+1);
          },10)
        },[timer])

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increase</button> <br /> <br />
      <button onClick={()=>{setVisible(!visible)}}>
        {visible? "Hide" : "show"}
      </button>
      {
        visible &&   "this is visible"
      }

      <h1>Timer: {timer}</h1>
    </div>
  )
}

export default Count

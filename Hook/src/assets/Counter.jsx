import React, { useEffect, useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    
    useEffect(()=>{
      const timerId = setInterval(()=>{
        setCount(count=>count+1);
      },1000)

      return ()=>{
        clearInterval(timerId);
      }
    },[])
  return (
    <>
       <h1>count = {count}</h1>
    </>
  )
}

export default Counter

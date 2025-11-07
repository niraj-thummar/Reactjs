import React from 'react'
import { useState } from 'react'


function Cal() {
    const [data, setData] = useState('')

    const update = (value)=>{
        if(value == '='){
                const exp = data.replace(/sin/g, 'Math.sin')
                .replace(/cos/g, 'Math.cos')
                .replace(/tan/g, 'Math.tan')
                .replace(/log/g, 'Math.log') 
                .replace(/sqrt/g, 'Math.sin')
                .replace(/exp/g, 'Math.sin')
                .replace(/pow/g, 'Math.sin')
                .replace(/π/g, 'Math.PI')
           
            setData(eval(exp))
        }
        else if(value == 'C'){
            setData('')
        }
        else if(value == '->'){
            setData(data.slice(0, -1))
        }
        else{
            setData(data + value)
        }
    }
  return (
    <div>
      <table border={1}>
      <tr>
        <td colSpan={4}><input value={data} type="text" disabled/></td>
      </tr>
      <tr>
        <td><button onClick={()=>{update('sin')}}>sin</button></td>
        <td><button onClick={()=>{update('cos')}}>cos</button></td>
        <td><button onClick={()=>{update('tan')}}>tan</button></td>
        <td><button onClick={()=>{update('log')}}>log</button></td>
      </tr>
      <tr>
        <td><button onClick={()=>{update('sqrt')}}>sqrt</button></td>
        <td><button onClick={()=>{update('exp')}}>exp</button></td>
        <td><button onClick={()=>{update('/')}}>/</button></td>
        <td><button onClick={()=>{update('pi')}}>π</button></td>
      </tr>

      <tr>
        <td><button onClick={()=>{update('4')}}>4</button></td>
        <td><button onClick={()=>{update('5')}}>5</button></td>
        <td><button onClick={()=>{update('6')}}>6</button></td>
        <td><button onClick={()=>{update('*')}}>*</button></td>
      </tr>

      <tr>
        <td><button onClick={()=>{update('1')}}>1</button></td>
        <td><button onClick={()=>{update('2')}}>2</button></td>
        <td><button onClick={()=>{update('3')}}>3</button></td>
        <td><button onClick={()=>{update('-')}}>-</button></td>
      </tr>

      <tr>
        <td><button onClick={()=>{update('0')}}>0</button></td>
        <td><button onClick={()=>{update('.')}}>.</button></td>
        <td><button onClick={()=>{update('=')}}>=</button></td>
        <td><button onClick={()=>{update('+')}}>+</button></td>
      </tr>

      <tr>
        <td><button onClick={()=>{update('C')}}>C</button></td>
        <td><button onClick={()=>{update('->')}}>{'->'}</button></td>
        <td><button onClick={()=>{update('(')}}>{'('}</button></td>
        <td><button onClick={()=>{update(')')}}>{')'}</button></td>
      </tr>
     </table>
    </div>
  )
}

export default Cal

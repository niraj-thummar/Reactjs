import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Header } from "./Componant/Header";
import { Abc, Bcd, n } from "./Componant/com";
import { InnerComponant } from "./Componant/com";
import { HelloFrd } from './Componant/com';
import MapDemo from './Componant/MapDemo';
import Map from './Componant/Map';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Header/>
    <h1>hello world</h1>
    <Abc/> <br />
    <Abc/>
    <br/>
    <Bcd/>
    <h1>{n}</h1>
    <InnerComponant name = "Thummar Niraj Bhaveshbhai"/>
    <HelloFrd/> */}
    
    <table border={1}>
      <thead>
        <tr>
          <th>name</th>
          <th>id</th>
        </tr>
      </thead>
      <tbody>
        <MapDemo />
      </tbody>
    </table>

    <Map />
  </StrictMode>
)

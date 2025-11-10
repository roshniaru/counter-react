import React from 'react'
import Subscribebtn from "./pages/dashboard/Dashboard";

import Components from './Components'
import Profilecard from './profilecard';
import Login from './Login';



export default function App() {
  return (
    <div>
    
        <Components/>
        <Subscribebtn/>
        <Profilecard name="roshni" age={20} hobby="movies"/>
        <Profilecard name="jenefa" age={20} hobby="judo"/>
        <Profilecard name="viruthiga" age={20} hobby="drawing"/>
      <Login isLoggedin={false}/>
     
    
      
        
         
       
        </div>
  )
}

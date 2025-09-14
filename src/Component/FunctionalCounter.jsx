import React, { useState } from 'react'

const FunctionalCounter = () => {
   const [count,setCount]=useState(0);

   const increment=()=>{
    setCount(count+1)
   }
   
   const decrement=()=>{
    if(count>0){
        setCount(count-1)
    }
   }
  return (
    <div>
        <h2>Funtional Component</h2>
        <h1>Count:{count}</h1>
        <button className='ml-2' onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
    </div>
  )
}

export default FunctionalCounter
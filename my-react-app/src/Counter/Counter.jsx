
import React, { useState } from 'react'

const Counter = () => {
    const[count,setCount]=React.useState(0)

    const add=()=>{
        setCount(count+1)
    }

    const reset=()=>{
        setCount(0)
    }
    const minus=()=>{
        setCount(count-1)
    }
    
  return (
    <div>
            <h1 className="counter">Counter: {count}</h1>
            <button className="button" onClick={add}>+</button>
            <button className="button" onClick={reset}>Reset</button>
            <button className="button" onClick={minus}>-</button>
    </div>
  )
}

export default Counter
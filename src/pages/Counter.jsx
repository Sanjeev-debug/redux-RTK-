import React from 'react'
import './Counter.css'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset } from '../redux/CounterSlice'

const Counter = () => {
    
    const value=useSelector((state)=>state.counter.value);
const dispatch=useDispatch();

  return (
    <div className='counterMain' >
        <h1>Counter</h1>
        
       <div className='counter'>
         <h2>Count :{value} </h2>
         <button onClick={()=>dispatch(increment(1))} >Increase</button>
         <button onClick={()=>dispatch(decrement(1))} >Decrease</button>
         <button onClick={()=>dispatch(reset())} >Reset</button>
       </div>
    </div>
  )
}

export default Counter
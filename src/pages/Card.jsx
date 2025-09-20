import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/CardSlice'

const Card = () => {

  const dispatch=useDispatch();
  const {items,loading,error}=useSelector((state)=>state.card);
  
  useEffect(()=>{
    dispatch(fetchProducts())
  },[dispatch]);

  if(loading )return <p>Loading...</p>
  if(error )return <p>Error:{error}</p>

  console.log(items)

  return (
    <>
    <h1>Card</h1>
    {
      items.map((item)=>(
        <h3 key={item.id}>{item.id}:{item.category}</h3>
        
      ))
    }
    </>
  )
}

export default Card
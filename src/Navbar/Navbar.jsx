import React from 'react'
import { NavLink } from 'react-router'
import './Navbar.css'

const Navbar = () => {
  return (
   <>
   <div style={{width:"100%",height:'70px',background:'black',color:'white',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
    <h1>Redux(RTK)</h1>
    <ul className='ul' >
        <li><NavLink style={{textDecoration:'none',color:'inherit'}} to={'/'} >Counter</NavLink></li>
        <li><NavLink style={{textDecoration:'none',color:'inherit'}}  to={'/card'} >Card</NavLink></li>
    </ul>
   </div>
   </>
  )
}

export default Navbar
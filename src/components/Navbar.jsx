import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
   <div className=" w-full flex items-center justify-between px-10 py-3">
      <h1>PRODUCTS</h1>
    <div className=' flex items-center justify-center gap-8'>
     <NavLink className={({isActive})=>isActive ? "red":""}  to={"/"}>Home</NavLink>
     <NavLink className={({isActive})=>isActive ? "red":""}  to={"/contact"}>Contact</NavLink>
     <NavLink className={({isActive})=>isActive ? "red":""}  to={"/about"}>About</NavLink>
     <NavLink className={({isActive})=>isActive ? "red":""}  to={"/product"}>Product</NavLink>
     <NavLink className={({isActive})=>isActive ? "red":""}  to={"/users"}>Users</NavLink>


    </div>
    </div>
  )
}

export default Navbar
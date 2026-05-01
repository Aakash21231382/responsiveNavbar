import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import '../assets/Navbar.css'
const Navbar = () => {

    const [open, setOpen] = useState(false);
  return (
    <div className='navbar'>

         <div className='container'>
     <div className='logo'>
        LOGO
     </div>
     <div >
     <RxHamburgerMenu className='menu-icon' onClick={() => setOpen (!open)}/>


     </div>

     <div className={`menu ${open ? "active" : " "}`}>
       <a href="#">Home</a>
       <a href="#">About</a>
       <a href="#">Course</a>
       <a href="#">Contact</a>
       <button className='btn btn-primary'>Contact </button>
     </div>


     </div>
    </div>
  )
}

export default Navbar
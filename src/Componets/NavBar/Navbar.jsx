import React from 'react'
import './Navbar.css'
import logo from '../../assets/sc.svg'



function Navbar() {
  return (
    <div className='nav-bar'>
      <img src={logo} alt="Logo" className='logo' />
      <h1>Hello Sura</h1>
    </div>
  )
}

export default Navbar

import React from 'react'
import './Navbar.css'
import logo from '../../assets/lastt.svg'



function Navbar() {
  return (
    <div className='nav-bar'>
      <img src={logo} alt="Logo"  />
      <ul className='nav-menu'>
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
        <li>Portfolio</li>
      </ul>
      <div className="nav-connect">Connect With Me</div>
    </div>
  )
}

export default Navbar

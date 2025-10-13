import React from 'react'
import './Hero.css'
import profile_img from '../../assets/pp.png'

function Hero() {
  return (
    <div className='hero'>
      <img src={profile_img} alt="" />
      <h1><span>I'm Surafel Moges,</span> Fullstack Web developer  based in Ethiopia.</h1>
      <p>I am a frontend developer from Addis Ababa, Ethiopia with 2 years of experience in Some companies like Convex ICT and Chappa.</p>
      <div className="hero-action">
        <div className="hero-connect">Connect with me</div>
        <div className="hero-resume">My Resume</div>
      </div>
      
    </div>
  )
}

export default Hero

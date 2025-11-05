import React from 'react'
import herosection from '../../public/herosection.png'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row">
      <div className="w-full order-2 md:order-1 md:w-1/2 mt-10 md:mt-32">
      <div className="space-y-9">
      <h1 className="text-5xl font-bold">
        Welcome to Readify to learn something <span className="text-pink-500">new everyday!!</span>
        </h1>
        <p>
        Your cozy digital library filled with books that match your mood and curiosity.  
  Explore stories that make you feel, dream, and discover — all in one place.
        </p>
        </div>
<Link to="/course" className="mt-6 btn btn-secondary bg-pink-500">Go to course</Link>
      </div>
      <div className="w-full order-1 md:w-1/2">
      <img src={herosection} className="w-[500px] h-[500px] object-contain mt-8"alt=""></img>
      </div>
      </div>
    </>
  )
}

export default HeroSection;

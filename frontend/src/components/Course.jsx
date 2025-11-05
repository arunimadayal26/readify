import React from 'react'
import Cards from './Cards'
import list from '../list.json'
import {Link} from 'react-router-dom'

function Course() {
  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
    <div className="mt-28 items-center justify-center text-center"> 
      <h1 className="text-2xl font-semibold md:text-4xl">
      We're delighted to have you <span className="text-pink-500">
         Here :)
      </span>
      </h1>
      <p className="mt-12">
      Explore our carefully curated courses designed to help you grow, learn, and achieve your goals. Whether you’re starting out or looking to advance your skills, you’ll find resources and guidance every step of the way.
      </p>
      <Link to="/">
      <button className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 duration-300">Back</button>
      </Link>
   </div>
   <div className="mt-12 grid grid-cols-1 md:grid-cols-4">
      {
        list.map((item)=>(
          <Cards key={item.id} item={item} />
        ))
      }
   </div>
    </div>
      
    </>
  )
}

export default Course

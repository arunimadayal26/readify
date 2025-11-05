import React from 'react'

function Cards({ item }) {
    
  return (
    <>
    <div className=" mt-4 my-3 mx-4">
      <div className="card bg-base-100 w-76 shadow-xl hover:scale-105 duration-300 dark:bg-slate-800 dark:text-white dark:border h-[500px]">
  <figure>
    <img
      src={item.image}
      alt="book" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">{item.category}</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions justify-between">
      <div className="badge badge-outline">${item.price}</div>
      <div className="cursor-pointer px-3 py-1 rounded-full hover:bg-pink-500 hover:text-white duration-200">
        Buy now
        </div>
    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards

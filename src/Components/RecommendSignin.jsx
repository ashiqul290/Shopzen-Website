import React from 'react'
import { Link } from 'react-router'

const RecommendSignin = () => {
  return (
    <>
    <div className=" text-center border-t border-b py-8 my-10  border-gray-300">

        <h2 className=' text-2xl font-bold'>See personalized recommendations</h2>
        <button className=' bg-amber-400 px-20 cursor-pointer my-3 py-2 rounded-[10px]  font-medium '>Sign in</button>
        <h4 className=' text-gray-700 font-medium '>New customer? <Link to={''} className='text-blue-500 hover:underline font-bold' >Start here.</Link>
</h4>

    </div>
    </>
  )
}

export default RecommendSignin
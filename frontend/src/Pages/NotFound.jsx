import React from 'react'
import { Link } from 'react-router-dom'


const NotFound = () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center gap-3'>
            <h1 className='text-9xl'>404</h1>
            <Link className='dark:bg-navigation-buttons-dark bg-navigation-buttons-light text-font-light dark:text-black cursor-pointer w-50 h-9.5 rounded-full flex items-center justify-center dark:hover:bg-navigation-hover-dark hover:bg-navigation-hover-light transition-all duration-300 ease dark:hover:text-font-dark hover:text-font-light hover:-translate-y-1.25 font-semibold' to='/Home'>Go Back</Link>
        </div>
    )
}

export default NotFound
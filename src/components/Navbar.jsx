import React from 'react'
import { SunMoon } from 'lucide-react'

const Navbar = () => {
    return (
        <div className='flex justify-between py-6 px-16 bg-gray-200 font-bold text-lg top-0 sticky z-20 shadow-xl'>
            <div>
                <h1>Tasks <span className='text-blue-500'>Flow</span> </h1>
            </div>
            <div className='flex justify-center items-center gap-2'>
                <SunMoon className='text-orange-500' />
                <h1>Theme</h1>
            </div>
        </div>
    )
}

export default Navbar

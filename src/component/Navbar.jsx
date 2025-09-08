import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white'>
            <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">
                <div className="logo font-bold text-2xl cursor-pointer">
                    <span className='text-green-700'>&lt;</span>
                    PASS
                    <span className='text-green-700'>OP /&gt;</span>
                </div>
                
                <button className='text-white bg-green-800 my-5 mx-2 rounded-full flex justify-center items-center border-white-500 border hover:bg-green-700'>
                    <img className='w-8 invert rounded-full p-1' src="/icon/github.png" alt="" />
                    <span className='font-bold px-1'><a href="https://github.com/mdsufiyan77" target='blank'>GitHub</a> </span>
                </button>

            </div>
        </nav>
    )
}

export default Navbar

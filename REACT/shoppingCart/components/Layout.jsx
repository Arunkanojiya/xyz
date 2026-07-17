import React from 'react'
import { Outlet } from 'react-router-dom'
import CartTab from './CartTab'
import Headers from './Header'
import { useSelector } from 'react-redux'
const Layout = () => {
    const statusTabCart = useSelector((state) => state.cart.statusTab);
    return (
        <div className='bg-zinc-200'>
            <main className={`w-[1200px] max-w-full m-auto p-5 transform transition-transform duration-500
            ${statusTabCart === false ? "" : '-translate-x-56'}
                `}>
                <Headers />
                <Outlet />
            </main>
            <CartTab />
        </div>
    )
}

export default Layout
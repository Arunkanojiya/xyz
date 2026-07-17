import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import iconCart from '../src/assets/images/iconCart.png';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { toggleStatusTab } from '../src/store/cart';
const Header = () => {
    const [totalQuantity, setTotalQuantity] = useState(0);
    const carts = useSelector((state) => state.cart.items);
    useEffect(() => {

        const totalQuantity = carts.reduce((total, item) => total + item.quantity, 0);
        setTotalQuantity(totalQuantity);
        console.log(totalQuantity);

    }, [carts])
    const dispatch = useDispatch();
    const handleOpenTabCart = () => {
        dispatch(toggleStatusTab());
    }
    return (
        <header className='flex justify-between items-center'>
            <Link to="/" className='text-xl font-semibold'>
                Home
            </Link>
            <div className='w-10 h-10 bg-gray-100 rounded-full flex justify-center items-center relative' onClick={handleOpenTabCart}>
                <img src={iconCart} alt="cart" className='w-6' />
                <span className='absolute top-2/3 right-1/ 2 bg-red-500 text-white text-sm w-5 h-5 rounded-full flex justify-center items-center'>{totalQuantity}</span>
            </div>
        </header>
    )
}

export default Header

import React, { useEffect, useState } from 'react'
import { products } from '../src/product';
import { useDispatch } from 'react-redux';
import { changeQuantity } from '../src/store/cart';
const CartItem = ({ data }) => {
    const { productId, quantity } = data;
    const [details, setDetails] = useState([]);
    useEffect(() => {
        const findDetails = products.filter(item => item.id === productId);
        setDetails(findDetails[0]);
    }, [productId])

    const dispatch = useDispatch();

    const handleMinusQuantity = () => {
        if (quantity > 1) {
            dispatch(changeQuantity({ productId, quantity: quantity - 1 }));
        } else {
            // optional: remove item if quantity hits 0
            dispatch(changeQuantity({ productId, quantity: 0 }));
        }
    };

    const handlePlusQuantity = () => {
        dispatch(changeQuantity({ productId, quantity: quantity + 1 }));
    };

    return (
        <div className='flex justify-between items-center bg-slate-600 text-white p-2 border-b-2 border-slate-700 gap-5 rounded-md'>
            <img src={details.image} alt="" className='w-12' />
            <h3>{details.name}</h3>
            <p>{details.price * quantity}</p>
            <div className='w-20 flex justify-between'>
                <button className='bg-gray-200 rounded-full w-6 h-6 text-cyan-600' onClick={handleMinusQuantity}>-</button>
                <span>{quantity}</span>
                <button className='bg-gray-200 rounded-full w-6 h-6 text-cyan-600' onClick={handlePlusQuantity}>+</button>
            </div>
        </div>
    )
}

export default CartItem
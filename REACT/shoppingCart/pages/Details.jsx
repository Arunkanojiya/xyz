import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../src/product'; // remove src if using Vite
import { addToCart } from '../src/store/cart';
import { useDispatch } from 'react-redux';
const Details = () => {
    const { slug } = useParams();
    const [details, setDetails] = useState([]);
    const [quantity, setQuantity] = useState(1);

    const dispatch = useDispatch();
    const handleMinusQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        } else {
            setQuantity(1);
        }
    }

    const handlePlusQuantity = () => {
        setQuantity(quantity + 1);
    }

    const handleAddToCart = () => {
        dispatch(addToCart({ productId: details.id || details.slug, quantity }));

    }

    useEffect(() => {
        const product = products.filter(item => item.slug === slug);

        if (product.length > 0) {
            setDetails(product[0]);
        } else {
            // redirect or show not found
            window.location.href = '/';
        }
    }, [slug]);

    if (!details) return <p>Loading...</p>;

    return (
        <div>
            <h2 className='text-3xl text-center'>PRODUCT DETAILS</h2>
            <div className='grid grid-cols-2 gap-5 mt-5'>
                <div>
                    <img src={details.image} alt={details.name} className='w-full' />
                </div>
                <div className='flex flex-col gap-5'>
                    <h1 className='text-4xl uppercase font-bold'>{details.name}</h1>
                    <p className='font-bold text-3xl'>${details.price}</p>
                    <div className='flex gap-5'>
                        <div className='flex gap-2 justify-center items-center'>
                            <button className='bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center' onClick={handleMinusQuantity}>-</button>
                            <span className='bg-gray-200 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center'>{quantity}</span>
                            <button className='bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center' onClick={handlePlusQuantity}>+</button>
                        </div>
                        <button className='bg-slate-900 text-white px-7 py-3 rounded-xl shadow-2xl' onClick={handleAddToCart}>Add To Cart</button>
                    </div>
                    <p>
                        {details.description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Details;

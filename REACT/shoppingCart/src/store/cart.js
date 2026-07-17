import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    items: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
    statusTab:false,
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => { 
            const { productId, quantity } = action.payload;

            const existingItem = state.items.find((item) => item.productId === productId);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({ productId, quantity });
            }
                localStorage.setItem('cartItems', JSON.stringify(state.items));
        },
        changeQuantity: (state, action) => {
            const { productId, quantity } = action.payload;

            if (quantity <= 0) {
                // remove the item completely
                state.items = state.items.filter(item => item.productId !== productId);
            } else {
                // update the quantity
                const existingItem = state.items.find(item => item.productId === productId);
                if (existingItem) {
                    existingItem.quantity = quantity;
                }
            }
            localStorage.setItem('cartItems', JSON.stringify(state.items));
        },
        toggleStatusTab:(state) => {
            if(state.statusTab == false) {
                state.statusTab = true;
            }else{
                state.statusTab = false; 
            }
            localStorage.setItem('cartItems', JSON.stringify(state.items));
    }}
})

export const { addToCart, changeQuantity,toggleStatusTab } = cartSlice.actions;

export default cartSlice.reducer;
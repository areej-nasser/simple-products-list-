import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',

    initialState: {
        items: [],
        totalItems: 0,
        totalPrice: 0,
    },

    reducers: {
        addToCart: (state, action) => {
            const { productId, price, quantity, title, thumbnail } = action.payload;
            const existingItem = state.items.find(
                (item) => item.productId === productId
            );
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({ productId, price, quantity, title, thumbnail });
            }
            state.totalItems += quantity;
            state.totalPrice += price * quantity;
            // state.totalPrice = state.totalPrice.toFixed(2)
            state.totalPrice = parseFloat(state.totalPrice.toFixed(2));

        },

        removeFromCart: (state, action) => {
            const { productId, price, quantity } = action.payload;
            const existingItem = state.items.find(
                (item) => item.productId === productId
            )
            if (existingItem) {
                existingItem.quantity -= quantity;
                if (existingItem.quantity === 0) {
                    state.items = state.items.filter(
                        (item) => item.productId !== productId
                    );
                }
            }
            state.totalItems -= quantity;
            state.totalPrice -= price * quantity;
            state.totalPrice = parseFloat(state.totalPrice.toFixed(2));
        }

    },

})
export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
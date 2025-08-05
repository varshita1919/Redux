import { ADD_TO_CART, REMOVE_FROM_CART } from "./action";

const initialState = {
    cart: []
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            const existingItem = state.cart.find(item => item.product.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    cart: state.cart.map(item =>
                        item.product.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                    )
                };
            } else {
                return {
                    ...state,
                    cart: [...state.cart, { product: action.payload, quantity: 1 }]
                };
            }

        case REMOVE_FROM_CART:
            const Item = state.cart.find(item => item.product.id === action.payload.id);
            if (Item && Item.quantity > 1) {
                return {
                    ...state,
                    cart: state.cart.map(item =>
                        item.product.id === action.payload.id
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    )
                };
            } else {
                return {
                    ...state,
                    cart: state.cart.filter(item => item.product.id !== action.payload.id)
                };
            }

        default:    
            return state;
    }
};

export default cartReducer;

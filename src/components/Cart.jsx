import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../new_redux/action";

function Cart() {
    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    let total = 0;
    cartItems.forEach(item => {
    total += item.product.price * item.quantity;
    });


    return (
        <div>
            <h2>Cart Page:</h2>
            {cartItems.length === 0 && <p>Cart is Empty</p>}
            <ul>
                {cartItems.map((item, index) => (
                    <li key={index}>
                        {item.product.name} - Rs{item.product.price} × {item.quantity} = Rs{item.product.price * item.quantity}
                        <button
                            onClick={() => dispatch(removeFromCart(item.product))}
                            style={{ marginLeft: '10px' }}>Remove </button>
                    </li>
                ))}
            </ul>
            {cartItems.length > 0 && (
                <h3>Total Cost: Rs {total}</h3>
            )}
        </div>
    );
}

export default Cart;

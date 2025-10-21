import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between p-2 border-b">
              <span>{item.product_name} ({item.quantity})</span>
              <span>${item.price}</span>
              <button className="text-red-600" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
          <div className="mt-4 font-bold">Total: ${total}</div>
          <button className="mt-2 bg-green-700 text-white px-4 py-2 rounded" onClick={clearCart}>Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;

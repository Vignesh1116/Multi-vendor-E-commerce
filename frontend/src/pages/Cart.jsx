import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { addToCart, decreaseCart, removeFromCart, clearCart, getTotals } from '../features/cart/cartSlice';

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTotals());
  }, [cart, dispatch]);

  const handleRemoveFromCart = (cartItem) => {
    dispatch(removeFromCart(cartItem));
  };
  const handleDecreaseCart = (cartItem) => {
    dispatch(decreaseCart(cartItem));
  };
  const handleIncreaseCart = (cartItem) => {
    dispatch(addToCart(cartItem));
  };
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      {cart.cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-50 text-indigo-500 mb-6">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is currently empty</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Browse our amazing products and find something you'll love!</p>
          <Link to="/" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
            <ArrowLeft className="w-5 h-5 mr-2" /> Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <div className="flow-root">
              <ul className="divide-y divide-gray-200">
                {cart.cartItems.map((cartItem) => (
                  <li key={cartItem._id} className="py-6 flex">
                    <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-xl overflow-hidden">
                      <img
                        src={cartItem.images[0]?.url}
                        alt={cartItem.name}
                        className="w-full h-full object-center object-cover"
                      />
                    </div>

                    <div className="ml-4 flex-1 flex flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3 className="line-clamp-2 pr-4">{cartItem.name}</h3>
                          <p className="ml-4">₹{(cartItem.price * cartItem.cartQuantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{cartItem.category}</p>
                      </div>
                      <div className="flex-1 flex items-end justify-between text-sm">
                        
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button onClick={() => handleDecreaseCart(cartItem)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-l-lg transition">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 font-semibold text-gray-900">{cartItem.cartQuantity}</span>
                          <button onClick={() => handleIncreaseCart(cartItem)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-r-lg transition">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex">
                          <button
                            type="button"
                            onClick={() => handleRemoveFromCart(cartItem)}
                            className="font-medium text-red-500 hover:text-red-600 flex items-center"
                          >
                            <Trash2 className="w-4 h-4 mr-1" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex justify-start">
                <button onClick={handleClearCart} className="text-gray-500 hover:text-red-600 text-sm font-medium border border-gray-200 px-4 py-2 rounded-lg hover:border-red-200 transition">
                    Clear Cart
                </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="flow-root">
                <dl className="-my-4 text-sm divide-y divide-gray-200">
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-gray-600">Subtotal ({cart.cartTotalQuantity} items)</dt>
                    <dd className="font-medium text-gray-900">₹{cart.cartTotalAmount.toFixed(2)}</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-gray-600">Shipping estimate</dt>
                    <dd className="font-medium text-gray-900">₹50.00</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-gray-600">Tax estimate</dt>
                    <dd className="font-medium text-gray-900">₹80.00</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-base font-bold text-gray-900">Order total</dt>
                    <dd className="text-base font-bold text-indigo-600">₹{(cart.cartTotalAmount + 50.00 + 80.00).toFixed(2)}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <Link to="/checkout" className="w-full flex justify-center items-center px-6 py-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition transform hover:-translate-y-0.5">
                  Proceed to Checkout
                </Link>
                <div className="mt-4 flex justify-center">
                    <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        or Continue Shopping <span aria-hidden="true"> &rarr;</span>
                    </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;

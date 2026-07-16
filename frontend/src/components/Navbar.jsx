import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, Package } from 'lucide-react';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const { cartTotalQuantity } = useSelector(state => state.cart);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                ShopSphere
              </span>
            </Link>
          </div>

          <div className="flex-1 max-w-lg mx-8 hidden md:block">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                placeholder="Search products, brands and categories..."
              />
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <Link to="/track-order" className="hidden md:flex items-center gap-1 text-gray-500 hover:text-indigo-600 transition">
              <Package className="h-5 w-5" />
              <span className="font-medium text-sm">Track Order</span>
            </Link>
            
            <Link to="/cart" className="text-gray-500 hover:text-indigo-600 transition relative">
              <ShoppingCart className="h-6 w-6" />
              {cartTotalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform bg-indigo-600 rounded-full">
                  {cartTotalQuantity}
                </span>
              )}
            </Link>
            
            <Link to="/login" className="hidden md:flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition">
              <User className="h-6 w-6" />
              <span className="font-medium text-sm">Sign In</span>
            </Link>
            
            <button className="md:hidden text-gray-500 hover:text-indigo-600">
              <Menu className="h-6 w-6" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;

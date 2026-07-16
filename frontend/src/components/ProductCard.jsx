import { ShoppingCart, Star } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../features/cart/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
  };

  return (
    <div className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={product.images[0]?.url || 'https://via.placeholder.com/400'} 
            alt={product.name} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-gray-900 shadow-sm">
            ₹{product.price.toFixed(2)}
          </div>
        </div>
        
        <div className="p-6">
          <div className="text-xs text-indigo-600 font-semibold tracking-wide uppercase mb-1">
            {product.category}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition">
            {product.name}
          </h3>
          
          <div className="flex items-center mb-4">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm text-gray-600 font-medium">{product.rating} ({product.numReviews} reviews)</span>
          </div>
        </div>
      </Link>
      
      <div className="px-6 pb-6 mt-auto">
        <button 
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-300"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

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
    <div className="group bg-white rounded shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-gray-300 transition duration-300 flex flex-col">
      <Link to={`/product/${product._id}`} className="block relative h-56 overflow-hidden bg-gray-50 border-b border-gray-100">
        <img 
          src={product.images[0]?.url || 'https://via.placeholder.com/400'} 
          alt={product.name} 
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/eeeeee/999999?text=Product'; }}
          className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-105 transition duration-500"
        />
        {/* Mock discount tag */}
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm">
          Sale
        </div>
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/product/${product._id}`} className="block group-hover:text-blue-600 transition">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {product.category}
          </div>
          <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 h-10 leading-tight">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
             {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
             ))}
          </div>
          <span className="ml-1 text-xs text-blue-600 hover:underline cursor-pointer">({product.numReviews})</span>
        </div>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-gray-500 line-through">₹{(product.price * 1.2).toLocaleString()}</span>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-gray-100 text-gray-800 flex items-center justify-center hover:bg-gray-900 hover:text-white transition shadow-sm border border-gray-200"
            title="Add to Cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

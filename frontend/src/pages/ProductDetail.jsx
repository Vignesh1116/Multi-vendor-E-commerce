import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ShoppingCart, Zap, Star, ShieldCheck, ArrowLeft, Truck, Check } from 'lucide-react';
import { useState } from 'react';
import { addToCart } from '../features/cart/cartSlice';
import { mockProducts } from '../data/mockData';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('features');

  // Find product by id from mockData
  const product = mockProducts.find((p) => p._id === id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">Return to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleBuyNow = () => {
    dispatch(addToCart(product));
    navigate('/cart');
  };

  return (
    <div className="py-8">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Products
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 lg:p-12 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="aspect-w-1 aspect-h-1 w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
              <img 
                src={product.images[0]?.url} 
                alt={product.name} 
                className="w-full h-full object-center object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="text-indigo-600 font-bold uppercase tracking-wider text-sm mb-2">{product.category}</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="ml-1 font-bold text-yellow-700">{product.rating}</span>
              </div>
              <span className="text-gray-500 hover:text-indigo-600 cursor-pointer underline transition">Read {product.numReviews} Reviews</span>
            </div>

            <div className="text-4xl font-black text-gray-900 mb-6">₹{product.price.toLocaleString()}</div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <Truck className="text-indigo-500 w-6 h-6" />
                <div>
                  <div className="font-bold text-gray-900 text-sm">Free Delivery</div>
                  <div className="text-xs text-gray-500">2-3 business days</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <ShieldCheck className="text-green-500 w-6 h-6" />
                <div>
                  <div className="font-bold text-gray-900 text-sm">1 Year Warranty</div>
                  <div className="text-xs text-gray-500">100% Genuine</div>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-indigo-50 text-indigo-700 border border-indigo-100 py-4 px-8 rounded-xl font-bold hover:bg-indigo-100 hover:border-indigo-200 transition flex items-center justify-center shadow-sm"
              >
                <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-8 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center shadow-md transform hover:-translate-y-0.5"
              >
                <Zap className="w-5 h-5 mr-2" /> Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button 
            className={`flex-1 py-4 text-center font-bold text-sm ${activeTab === 'features' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('features')}
          >
            Features & Specs
          </button>
          <button 
            className={`flex-1 py-4 text-center font-bold text-sm ${activeTab === 'reviews' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('reviews')}
          >
            Customer Reviews ({product.numReviews})
          </button>
        </div>
        
        <div className="p-8">
          {activeTab === 'features' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="text-center py-10">
                  <Star className="w-12 h-12 text-yellow-400 fill-current mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.rating} out of 5</h3>
                  <p className="text-gray-500">Based on {product.numReviews} reviews</p>
                  <button className="mt-6 border border-gray-300 rounded-lg px-6 py-2 font-medium hover:bg-gray-50 transition">Write a Review</button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ShoppingCart, Star, ShieldCheck, ArrowLeft, Truck, Check } from 'lucide-react';
import { useState } from 'react';
import { addToCart } from '../features/cart/cartSlice';
import { mockProducts } from '../data/mockData';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('features');
  const [mainImage, setMainImage] = useState(0);

  // Find product by id from mockData
  const product = mockProducts.find((p) => p._id === id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">Product Not Found</h2>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">Return to Home</Link>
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
    <div className="py-4">
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="hover:text-blue-600">Home</Link> &gt;{' '}
        <Link to={`/category/${product.category}`} className="hover:text-blue-600">{product.category}</Link> &gt;{' '}
        <span className="text-gray-900">{product.name}</span>
      </div>

      <div className="bg-white border border-gray-200 p-6 mb-8 flex flex-col lg:flex-row gap-10">
        
        {/* Left: Image Gallery */}
        <div className="w-full lg:w-2/5 flex flex-col gap-4">
          <div className="w-full aspect-square border border-gray-200 flex items-center justify-center bg-white p-4">
            <img 
              src={product.images[mainImage]?.url || product.images[0]?.url} 
              alt={product.name} 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/eeeeee/999999?text=Product'; }}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(idx)}
                  className={`w-16 h-16 flex-shrink-0 border ${mainImage === idx ? 'border-blue-500 shadow-sm' : 'border-gray-200 hover:border-gray-300'} flex items-center justify-center p-1 bg-white`}
                >
                  <img 
                    src={img.url} 
                    alt="thumbnail" 
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/eeeeee/999999?text=Product'; }}
                    className="max-w-full max-h-full object-contain" 
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Middle/Right: Product Info */}
        <div className="w-full lg:w-3/5 flex flex-col">
          <h1 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-2 leading-tight">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
            <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
               ))}
            </div>
            <span className="text-sm text-blue-600 hover:underline cursor-pointer">{product.rating} rating</span>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-blue-600 hover:underline cursor-pointer">{product.numReviews} answered questions</span>
          </div>

          <div className="mb-4">
             <span className="text-sm text-gray-500 mr-2">M.R.P.:</span>
             <span className="text-sm text-gray-500 line-through">₹{(product.price * 1.2).toLocaleString()}</span>
          </div>
          <div className="mb-4 flex items-baseline">
             <span className="text-lg text-gray-700 mr-1">-20%</span>
             <span className="text-3xl font-medium text-red-700">₹{product.price.toLocaleString()}</span>
          </div>
          <div className="text-sm text-gray-900 mb-6 font-bold">
            Inclusive of all taxes
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 py-4 border-y border-gray-200">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="text-gray-700 w-6 h-6" />
              <div className="text-xs text-blue-600">Free Delivery</div>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="text-gray-700 w-6 h-6" />
              <div className="text-xs text-blue-600">1 Year Warranty</div>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ArrowLeft className="text-gray-700 w-6 h-6" />
              <div className="text-xs text-blue-600">7 Days Replacement</div>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Check className="text-gray-700 w-6 h-6" />
              <div className="text-xs text-blue-600">Top Brand</div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-base font-bold text-gray-900 mb-2">About this item</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-800">
              {product.features?.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-yellow-400 text-gray-900 border border-yellow-500 py-3 px-8 rounded-full font-medium hover:bg-yellow-500 transition shadow-sm"
            >
              Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 bg-orange-500 text-white border border-orange-600 py-3 px-8 rounded-full font-medium hover:bg-orange-600 transition shadow-sm"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="bg-white border border-gray-200">
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button 
            className={`px-8 py-3 font-medium text-sm border-r border-gray-200 ${activeTab === 'features' ? 'bg-white text-gray-900 border-t-2 border-t-orange-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
            onClick={() => setActiveTab('features')}
          >
            Product Description
          </button>
          <button 
            className={`px-8 py-3 font-medium text-sm border-r border-gray-200 ${activeTab === 'reviews' ? 'bg-white text-gray-900 border-t-2 border-t-orange-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
            onClick={() => setActiveTab('reviews')}
          >
            Customer Reviews
          </button>
        </div>
        
        <div className="p-6">
          {activeTab === 'features' && (
            <div className="text-sm text-gray-800 leading-relaxed max-w-4xl">
              <p>{product.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
               <div className="flex items-center gap-4 mb-4">
                  <div className="flex text-yellow-400">
                     {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                     ))}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{product.rating} out of 5</h3>
               </div>
               <p className="text-sm text-gray-500 mb-4">{product.numReviews} global ratings</p>
               <button className="border border-gray-300 rounded px-4 py-1 text-sm font-medium hover:bg-gray-50 transition shadow-sm">Write a product review</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

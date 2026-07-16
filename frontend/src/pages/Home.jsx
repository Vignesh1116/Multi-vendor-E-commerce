import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const mockProducts = [
  {
    _id: '1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: 348.00,
    images: [{ url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80' }],
    category: 'Electronics',
    rating: 4.8,
    numReviews: 324
  },
  {
    _id: '2',
    name: 'Apple MacBook Pro M3 Max 14"',
    price: 3199.00,
    images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' }],
    category: 'Computers',
    rating: 4.9,
    numReviews: 128
  },
  {
    _id: '3',
    name: 'Nike Air Max 270 React',
    price: 150.00,
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' }],
    category: 'Fashion',
    rating: 4.6,
    numReviews: 89
  },
  {
    _id: '4',
    name: 'Dyson V15 Detect Absolute',
    price: 699.99,
    images: [{ url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80' }],
    category: 'Home Appliances',
    rating: 4.7,
    numReviews: 256
  }
];

const categories = [
  { name: 'Electronics', icon: '📱', color: 'bg-blue-100 text-blue-600' },
  { name: 'Fashion', icon: '👕', color: 'bg-pink-100 text-pink-600' },
  { name: 'Home & Garden', icon: '🛋️', color: 'bg-green-100 text-green-600' },
  { name: 'Beauty', icon: '✨', color: 'bg-purple-100 text-purple-600' },
  { name: 'Sports', icon: '⚽', color: 'bg-orange-100 text-orange-600' },
  { name: 'Toys', icon: '🧸', color: 'bg-yellow-100 text-yellow-600' },
];

const Home = () => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 text-white shadow-2xl">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        </div>
        
        <div className="relative z-10 px-8 py-20 md:py-32 md:px-16 flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Experience the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Shopping</span>
            </h1>
            <p className="text-lg md:text-xl text-indigo-100 mb-10 max-w-lg">
              ShopSphere brings you millions of products from verified sellers with lightning-fast delivery and secure payments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition transform flex items-center justify-center">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="px-8 py-4 bg-indigo-800/50 backdrop-blur-md text-white border border-indigo-700 font-bold rounded-full hover:bg-indigo-700 transition flex items-center justify-center">
                View Deals
              </button>
            </div>
          </div>
          
          {/* Features Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4 mt-12 md:mt-0">
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
              <Zap className="h-8 w-8 text-yellow-400 mb-4" />
              <h3 className="font-bold text-lg">Fast Delivery</h3>
              <p className="text-indigo-100 text-sm mt-1">Same day delivery on millions of items.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20">
              <ShieldCheck className="h-8 w-8 text-green-400 mb-4" />
              <h3 className="font-bold text-lg">Secure Payments</h3>
              <p className="text-indigo-100 text-sm mt-1">100% secure payment protection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <a href="#" className="text-indigo-600 font-medium hover:text-indigo-800">View All</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition transform hover:-translate-y-1">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 ${cat.color}`}>
                {cat.icon}
              </div>
              <span className="font-semibold text-gray-800">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

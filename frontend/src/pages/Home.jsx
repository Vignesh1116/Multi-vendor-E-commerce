import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts, categories } from '../data/mockData';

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
            <Link to={`/category/${cat.name}`} key={idx} className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition transform hover:-translate-y-1">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 ${cat.color}`}>
                {cat.icon}
              </div>
              <span className="font-semibold text-gray-800 text-center">{cat.name}</span>
            </Link>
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

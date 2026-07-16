import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Smartphone, Shirt, Armchair, Sparkles, Monitor, Activity, BookOpen, Watch, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts, categories } from '../data/mockData';

const iconMap = {
  Smartphone: <Smartphone className="w-8 h-8" />,
  Shirt: <Shirt className="w-8 h-8" />,
  Armchair: <Armchair className="w-8 h-8" />,
  Sparkles: <Sparkles className="w-8 h-8" />,
  Monitor: <Monitor className="w-8 h-8" />,
  Activity: <Activity className="w-8 h-8" />,
  BookOpen: <BookOpen className="w-8 h-8" />,
  Watch: <Watch className="w-8 h-8" />,
  ShoppingBag: <ShoppingBag className="w-8 h-8" />
};

const Home = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section - Clean, Realistic E-commerce Banner */}
      <section className="bg-gray-100 rounded-lg overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-sm border border-gray-200">
        <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 font-bold text-xs uppercase tracking-wider rounded-sm mb-4 w-max">
            Mega Sale
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
            Up to 50% Off on Top Brands
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-md">
            Discover the latest trends in electronics, fashion, and home appliances. Free shipping on orders over ₹499.
          </p>
          <button className="bg-gray-900 text-white font-bold py-3 px-8 rounded hover:bg-gray-800 transition w-max flex items-center shadow-sm">
            Shop Now <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
        <div className="md:w-1/2 h-64 md:h-96 w-full">
          <img 
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80" 
            alt="Promotional Banner" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Trust Signals */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-4 bg-white p-4 border border-gray-200 rounded shadow-sm">
          <Zap className="h-8 w-8 text-yellow-500" />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Fast Delivery</h4>
            <p className="text-xs text-gray-500">Same day dispatch</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-4 border border-gray-200 rounded shadow-sm">
          <ShieldCheck className="h-8 w-8 text-green-500" />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Secure Payment</h4>
            <p className="text-xs text-gray-500">100% secure checkout</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-4 border border-gray-200 rounded shadow-sm">
          <ArrowRight className="h-8 w-8 text-blue-500" />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Easy Returns</h4>
            <p className="text-xs text-gray-500">30 days return policy</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white p-4 border border-gray-200 rounded shadow-sm">
          <Smartphone className="h-8 w-8 text-indigo-500" />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">24/7 Support</h4>
            <p className="text-xs text-gray-500">Dedicated help center</p>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section>
        <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-2">
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wide">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <Link to={`/category/${cat.name}`} key={idx} className="bg-white rounded p-6 flex flex-col items-center justify-center cursor-pointer shadow-sm border border-gray-200 hover:border-gray-900 hover:shadow-md transition">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${cat.color}`}>
                {iconMap[cat.iconName]}
              </div>
              <span className="font-bold text-gray-700 text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-2">
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wide">Trending Products</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

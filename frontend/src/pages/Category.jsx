import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Filter } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const Category = () => {
  const { name } = useParams();
  
  // Filter products by category
  const filteredProducts = mockProducts.filter(
    (product) => product.category.toLowerCase() === name.toLowerCase()
  );

  return (
    <div className="py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 mb-8 border border-indigo-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 mb-4 transition">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900 capitalize">{name}</h1>
          <p className="text-gray-500 mt-2">Showing {filteredProducts.length} products in this category</p>
        </div>
        
        <button className="bg-white border border-gray-200 px-6 py-3 rounded-full flex items-center gap-2 font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-700 transition shadow-sm">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
          <p className="text-gray-500">We couldn't find any products in the {name} category.</p>
        </div>
      )}
    </div>
  );
};

export default Category;

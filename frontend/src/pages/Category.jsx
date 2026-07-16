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
      <div className="bg-white rounded border border-gray-200 p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
        <div>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline mb-2 transition">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 capitalize">{name}</h1>
          <p className="text-sm text-gray-500 mt-1">Showing {filteredProducts.length} products in this category</p>
        </div>
        
        <button className="bg-white border border-gray-300 px-4 py-2 rounded flex items-center gap-2 font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm text-sm">
          <Filter className="w-4 h-4" /> Filter & Sort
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

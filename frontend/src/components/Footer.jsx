import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="font-bold text-xl tracking-tight text-gray-900">
                ShopSphere
              </span>
            </Link>
            <p className="text-gray-500 text-sm">
              Your one-stop enterprise destination for premium products. Experience seamless shopping.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-4">
              <li><Link to="/categories" className="text-base text-gray-500 hover:text-indigo-600">Categories</Link></li>
              <li><Link to="/deals" className="text-base text-gray-500 hover:text-indigo-600">Deals of the Day</Link></li>
              <li><Link to="/new-arrivals" className="text-base text-gray-500 hover:text-indigo-600">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-4">
              <li><Link to="/help" className="text-base text-gray-500 hover:text-indigo-600">Help Center</Link></li>
              <li><Link to="/returns" className="text-base text-gray-500 hover:text-indigo-600">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="text-base text-gray-500 hover:text-indigo-600">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Partner with Us</h3>
            <ul className="space-y-4">
              <li><Link to="/seller/register" className="text-base text-gray-500 hover:text-indigo-600">Become a Seller</Link></li>
              <li><Link to="/delivery/register" className="text-base text-gray-500 hover:text-indigo-600">Delivery Partner</Link></li>
              <li><Link to="/affiliate" className="text-base text-gray-500 hover:text-indigo-600">Affiliate Program</Link></li>
            </ul>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} ShopSphere. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState } from 'react';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

const OrderTracking = () => {
  const [orderId, setOrderId] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    
    // Simulate API Call
    setTimeout(() => {
      setTrackingData({
        id: orderId || 'ORD-8932-XYZ',
        status: 'Shipped', // Options: Processing, Shipped, Out for Delivery, Delivered
        estimatedDelivery: 'Oct 24, 2026 by 8:00 PM',
        items: [
          { name: 'Sony WH-1000XM5 Wireless Headphones', qty: 1, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=150&q=80' }
        ],
        steps: [
          { name: 'Order Confirmed', completed: true, date: 'Oct 20, 2026 - 10:30 AM', icon: <CheckCircle className="w-6 h-6" /> },
          { name: 'Processing', completed: true, date: 'Oct 21, 2026 - 02:15 PM', icon: <Clock className="w-6 h-6" /> },
          { name: 'Shipped', completed: true, date: 'Oct 22, 2026 - 09:00 AM', icon: <Package className="w-6 h-6" /> },
          { name: 'Out for Delivery', completed: false, date: 'Pending', icon: <Truck className="w-6 h-6" /> },
          { name: 'Delivered', completed: false, date: 'Pending', icon: <CheckCircle className="w-6 h-6" /> }
        ]
      });
      setIsSearching(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">Track Your Order</h1>
        <p className="text-gray-500">Enter your order ID below to get real-time status updates.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 mb-12 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        
        <form onSubmit={handleSearch} className="relative z-10 flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. ORD-8932-XYZ"
            className="flex-1 pl-4 pr-3 py-4 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-base transition"
            required
          />
          <button
            type="submit"
            disabled={isSearching}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSearching ? 'Searching...' : 'Track Order'}
          </button>
        </form>
      </div>

      {trackingData && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-gray-100 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Order #{trackingData.id}</h2>
              <p className="text-gray-500 mt-1">Estimated Delivery: <span className="font-semibold text-gray-900">{trackingData.estimatedDelivery}</span></p>
            </div>
            <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wide">
              {trackingData.status}
            </div>
          </div>

          <div className="relative mb-12">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-100">
              <div style={{ width: '60%' }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            </div>
            <div className="flex justify-between w-full">
              {trackingData.steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 ${step.completed ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {step.icon}
                  </div>
                  <div className="mt-3 text-center">
                    <p className={`text-sm font-bold ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>{step.name}</p>
                    <p className="text-xs text-gray-500 mt-1 hidden sm:block">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Items in this shipment</h3>
            {trackingData.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <p className="font-semibold text-gray-900 line-clamp-1">{item.name}</p>
                  <p className="text-sm text-gray-500 mt-1">Qty: {item.qty}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
};

export default OrderTracking;

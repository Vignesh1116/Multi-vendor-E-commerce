export const mockProducts = [
  {
    _id: '1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: 29000.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80' },
      { url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Electronics',
    rating: 4.8,
    numReviews: 324,
    description: 'The best noise canceling headphones on the market. With two processors controlling eight microphones, Auto NC Optimizer for automatically optimizing noise canceling based on your wearing conditions and environment.',
    features: ['Industry-leading noise cancellation', '30-hour battery life', 'Touch sensor controls', 'Voice assistant compatible']
  },
  {
    _id: '2',
    name: 'Apple MacBook Pro M3 Max 14"',
    price: 250000.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Computers',
    rating: 4.9,
    numReviews: 128,
    description: 'Supercharged by M3 Max, MacBook Pro 14-inch is an absolute beast. It features a Liquid Retina XDR display, pro ports, and an incredible battery life.',
    features: ['M3 Max Chip', '36GB Unified Memory', '1TB SSD', 'Liquid Retina XDR Display']
  },
  {
    _id: '3',
    name: 'Nike Air Max 270 React',
    price: 12500.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Fashion',
    rating: 4.6,
    numReviews: 89,
    description: 'Nike\'s first lifestyle Air Max brings you style, comfort and big attitude in the Nike Air Max 270. The design draws inspiration from Air Max icons.',
    features: ['Breathable mesh upper', 'Max Air 270 unit', 'Foam midsole', 'Rubber outsole']
  },
  {
    _id: '4',
    name: 'Dyson V15 Detect Absolute',
    price: 58000.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Home Appliances',
    rating: 4.7,
    numReviews: 256,
    description: 'Dyson\'s most powerful, intelligent cordless vacuum. A precisely-angled laser makes invisible dust visible on hard floors – so you don\'t miss anything.',
    features: ['Laser dust detection', 'Piezo sensor', 'Up to 60 min run time', 'Advanced filtration']
  },
  {
    _id: '5',
    name: 'Samsung 65" Neo QLED 8K Smart TV',
    price: 320000.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Electronics',
    rating: 4.9,
    numReviews: 45,
    description: 'Experience the next level of picture quality with the Samsung Neo QLED 8K. Quantum Matrix Technology Pro precisely controls the exclusive new Quantum Mini LED.',
    features: ['8K Resolution', 'Neo Quantum Processor 8K', 'Object Tracking Sound Pro', 'Infinity One Design']
  },
  {
    _id: '6',
    name: 'Estee Lauder Advanced Night Repair',
    price: 8500.00,
    images: [
      { url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80' }
    ],
    category: 'Beauty',
    rating: 4.8,
    numReviews: 1024,
    description: 'The UK\'s #1 serum. Experience the serum your skin shouldn\'t live without. Advanced Night Repair harnesses the restorative power of night to deliver visible renewal.',
    features: ['Anti-aging', 'Hyaluronic Acid', '72-hour hydration', 'Oil-free']
  }
];

export const categories = [
  { name: 'Electronics', iconName: 'Smartphone', color: 'text-blue-600 bg-blue-50 border border-blue-100' },
  { name: 'Fashion', iconName: 'Shirt', color: 'text-pink-600 bg-pink-50 border border-pink-100' },
  { name: 'Home Appliances', iconName: 'Armchair', color: 'text-green-600 bg-green-50 border border-green-100' },
  { name: 'Beauty', iconName: 'Sparkles', color: 'text-purple-600 bg-purple-50 border border-purple-100' },
  { name: 'Computers', iconName: 'Monitor', color: 'text-indigo-600 bg-indigo-50 border border-indigo-100' },
  { name: 'Sports', iconName: 'Activity', color: 'text-orange-600 bg-orange-50 border border-orange-100' },
];

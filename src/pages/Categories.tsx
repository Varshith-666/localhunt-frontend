import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Coffee, ShoppingBag, Wrench, Heart, Car, Utensils, 
  Shirt, Home, Smartphone, Star, MapPin, Clock 
} from 'lucide-react';

const Categories: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: 'food-dining',
      name: 'Food & Dining',
      icon: Utensils,
      color: 'bg-red-500',
      count: 124,
      description: 'Restaurants, cafes, street food'
    },
    {
      id: 'retail-shopping',
      name: 'Retail & Shopping',
      icon: ShoppingBag,
      color: 'bg-purple-500',
      count: 89,
      description: 'Stores, markets, boutiques'
    },
    {
      id: 'services',
      name: 'Services',
      icon: Wrench,
      color: 'bg-blue-500',
      count: 156,
      description: 'Repair, maintenance, professional'
    },
    {
      id: 'health-wellness',
      name: 'Health & Wellness',
      icon: Heart,
      color: 'bg-emerald-500',
      count: 67,
      description: 'Medical, fitness, beauty'
    },
    {
      id: 'automotive',
      name: 'Automotive',
      icon: Car,
      color: 'bg-orange-500',
      count: 43,
      description: 'Car repair, parts, services'
    },
    {
      id: 'fashion-clothing',
      name: 'Fashion & Clothing',
      icon: Shirt,
      color: 'bg-pink-500',
      count: 78,
      description: 'Clothing, accessories, tailoring'
    },
    {
      id: 'home-garden',
      name: 'Home & Garden',
      icon: Home,
      color: 'bg-green-500',
      count: 92,
      description: 'Furniture, plants, home improvement'
    },
    {
      id: 'electronics',
      name: 'Electronics',
      icon: Smartphone,
      color: 'bg-indigo-500',
      count: 64,
      description: 'Gadgets, repair, accessories'
    }
  ];

  const featuredBusinesses = [
    {
      id: 1,
      name: "Maria's Coffee Corner",
      category: 'Food & Dining',
      rating: 4.8,
      reviews: 127,
      distance: '0.2 km',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '123 Main Street',
      hours: 'Open until 9:00 PM',
      featured: true
    },
    {
      id: 2,
      name: 'Fresh Fruits Market',
      category: 'Retail & Shopping',
      rating: 4.6,
      reviews: 89,
      distance: '0.5 km',
      image: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '456 Oak Avenue',
      hours: 'Open until 8:00 PM',
      featured: true
    },
    {
      id: 3,
      name: 'Tech Repair Hub',
      category: 'Services',
      rating: 4.9,
      reviews: 156,
      distance: '0.8 km',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '789 Tech Lane',
      hours: 'Open until 7:00 PM',
      featured: true
    }
  ];

  const allBusinesses = [
    ...featuredBusinesses,
    {
      id: 4,
      name: 'Wellness Spa',
      category: 'Health & Wellness',
      rating: 4.7,
      reviews: 92,
      distance: '1.2 km',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '321 Wellness Way',
      hours: 'Open until 10:00 PM'
    },
    {
      id: 5,
      name: 'Auto Care Center',
      category: 'Automotive',
      rating: 4.5,
      reviews: 73,
      distance: '1.5 km',
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '654 Service Road',
      hours: 'Open until 6:00 PM'
    },
    {
      id: 6,
      name: 'Fashion Boutique',
      category: 'Fashion & Clothing',
      rating: 4.4,
      reviews: 58,
      distance: '0.9 km',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: '987 Style Street',
      hours: 'Open until 9:00 PM'
    }
  ];

  const filteredBusinesses = selectedCategory
    ? allBusinesses.filter(business => 
        business.category === categories.find(cat => cat.id === selectedCategory)?.name
      )
    : allBusinesses;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Business Categories
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover local businesses organized by category. Find exactly what you're looking for.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories Grid */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(
                  selectedCategory === category.id ? null : category.id
                )}
                className={`p-6 rounded-2xl text-left transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white hover:shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                  selectedCategory === category.id ? 'bg-white bg-opacity-20' : category.color
                }`}>
                  <category.icon className={`h-6 w-6 ${
                    selectedCategory === category.id ? 'text-white' : 'text-white'
                  }`} />
                </div>
                <h3 className={`font-semibold mb-2 ${
                  selectedCategory === category.id ? 'text-white' : 'text-gray-900'
                }`}>
                  {category.name}
                </h3>
                <p className={`text-sm mb-2 ${
                  selectedCategory === category.id ? 'text-blue-100' : 'text-gray-600'
                }`}>
                  {category.description}
                </p>
                <span className={`text-sm font-medium ${
                  selectedCategory === category.id ? 'text-white' : 'text-blue-600'
                }`}>
                  {category.count} businesses
                </span>
              </button>
            ))}
          </div>

          {selectedCategory && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear filter
              </button>
            </div>
          )}
        </section>

        {/* Featured Businesses */}
        {!selectedCategory && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Businesses</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredBusinesses.map((business) => (
                <Link
                  key={business.id}
                  to={`/business/${business.id}`}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={business.image}
                      alt={business.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        {business.category}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {business.distance}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {business.name}
                    </h3>
                    <p className="text-gray-600 mb-3">{business.address}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-900 ml-1">
                            {business.rating}
                          </span>
                          <span className="text-sm text-gray-500 ml-1">
                            ({business.reviews})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-3 w-3 mr-1" />
                        {business.hours}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Business Listings */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory 
                ? `${categories.find(cat => cat.id === selectedCategory)?.name} Businesses`
                : 'All Businesses'
              }
            </h2>
            <span className="text-gray-600">
              {filteredBusinesses.length} results
            </span>
          </div>

          <div className="grid gap-6">
            {filteredBusinesses.map((business) => (
              <Link
                key={business.id}
                to={`/business/${business.id}`}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6"
              >
                <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-full md:w-48 h-32 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {business.name}
                        </h3>
                        <p className="text-gray-600 mb-2">{business.address}</p>
                      </div>
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">
                        {business.category}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span className="font-medium text-gray-900">
                          {business.rating}
                        </span>
                        <span className="text-gray-500 ml-1">
                          ({business.reviews} reviews)
                        </span>
                      </div>
                      
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        {business.distance} away
                      </div>
                      
                      <div className="flex items-center text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        {business.hours}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredBusinesses.length === 0 && (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                No businesses found
              </h3>
              <p className="text-gray-600">
                Try selecting a different category or check back later.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Categories;
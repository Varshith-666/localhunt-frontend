import React, { useState } from 'react';
import { MapPin, Star, Navigation, Filter, Search } from 'lucide-react';
import { useLocation } from '../context/LocationContext';

const MapView: React.FC = () => {
  const { location } = useLocation();
  const [selectedBusiness, setSelectedBusiness] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'food', name: 'Food & Dining' },
    { id: 'retail', name: 'Retail & Shopping' },
    { id: 'services', name: 'Services' },
    { id: 'health', name: 'Health & Wellness' },
  ];

  const businesses = [
    {
      id: 1,
      name: "Maria's Coffee Corner",
      category: 'food',
      rating: 4.8,
      reviews: 127,
      distance: '0.2 km',
      address: '123 Main Street',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=300',
      hours: 'Open until 9:00 PM'
    },
    {
      id: 2,
      name: 'Fresh Fruits Market',
      category: 'retail',
      rating: 4.6,
      reviews: 89,
      distance: '0.5 km',
      address: '456 Oak Avenue',
      coordinates: { lat: 40.7135, lng: -74.0055 },
      image: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=300',
      hours: 'Open until 8:00 PM'
    },
    {
      id: 3,
      name: 'Tech Repair Hub',
      category: 'services',
      rating: 4.9,
      reviews: 156,
      distance: '0.8 km',
      address: '789 Tech Lane',
      coordinates: { lat: 40.7140, lng: -74.0070 },
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300',
      hours: 'Open until 7:00 PM'
    },
    {
      id: 4,
      name: 'Wellness Spa',
      category: 'health',
      rating: 4.7,
      reviews: 92,
      distance: '1.2 km',
      address: '321 Wellness Way',
      coordinates: { lat: 40.7122, lng: -74.0045 },
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=300',
      hours: 'Open until 10:00 PM'
    }
  ];

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Explore Local Businesses</h1>
              {location && (
                <p className="text-gray-600 flex items-center mt-1">
                  <Navigation className="h-4 w-4 mr-2" />
                  Near {location.city}
                </p>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search businesses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-screen">
        {/* Map Section */}
        <div className="lg:w-2/3 h-64 lg:h-full bg-gray-200 relative overflow-hidden">
          {/* Simulated Map */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-emerald-100">
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                {/* Grid lines */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            
            {/* Business Markers */}
            {filteredBusinesses.map((business) => (
              <div
                key={business.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
                  selectedBusiness === business.id ? 'scale-125 z-10' : 'hover:scale-110'
                }`}
                style={{
                  left: `${20 + (business.id * 15)}%`,
                  top: `${30 + (business.id * 10)}%`
                }}
                onClick={() => setSelectedBusiness(selectedBusiness === business.id ? null : business.id)}
              >
                <div className={`relative ${selectedBusiness === business.id ? 'z-20' : ''}`}>
                  <MapPin
                    className={`h-8 w-8 ${
                      selectedBusiness === business.id 
                        ? 'text-red-600' 
                        : 'text-blue-600 hover:text-red-600'
                    } transition-colors duration-200`}
                  />
                  {selectedBusiness === business.id && (
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 min-w-48 z-30">
                      <img
                        src={business.image}
                        alt={business.name}
                        className="w-full h-20 object-cover rounded-md mb-2"
                      />
                      <h3 className="font-semibold text-gray-900 text-sm">{business.name}</h3>
                      <p className="text-xs text-gray-600 mb-1">{business.address}</p>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                          <span>{business.rating}</span>
                        </div>
                        <span className="text-gray-500">{business.distance}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* User Location */}
            {location && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-blue-600 rounded-full opacity-30 animate-ping"></div>
                </div>
              </div>
            )}
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <Filter className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Business List Section */}
        <div className="lg:w-1/3 bg-white overflow-y-auto">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Nearby Businesses ({filteredBusinesses.length})
            </h2>
            
            <div className="space-y-4">
              {filteredBusinesses.map((business) => (
                <div
                  key={business.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedBusiness === business.id
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                  onClick={() => setSelectedBusiness(selectedBusiness === business.id ? null : business.id)}
                >
                  <div className="flex space-x-3">
                    <img
                      src={business.image}
                      alt={business.name}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {business.name}
                      </h3>
                      <p className="text-sm text-gray-600 truncate">
                        {business.address}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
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
                        <span className="text-sm text-gray-500">
                          {business.distance}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {business.hours}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredBusinesses.length === 0 && (
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No businesses found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
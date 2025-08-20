import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import MapView from './pages/MapView';
import Categories from './pages/Categories';
import BusinessDetail from './pages/BusinessDetail';
import Messages from './pages/Messages';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';

function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/business/:id" element={<BusinessDetail />} />
              <Route path="/messages" element={<Messages />} />
            </Routes>
          </div>
        </Router>
      </LocationProvider>
    </AuthProvider>
  );
}

export default App;
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  type: 'user' | 'vendor';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: 'user' | 'vendor') => Promise<boolean>;
  register: (name: string, email: string, password: string, type: 'user' | 'vendor') => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, type: 'user' | 'vendor'): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      name: type === 'vendor' ? 'Local Business Owner' : 'John Doe',
      email,
      type,
      avatar: `https://images.pexels.com/photos/${type === 'vendor' ? '3184460' : '1043471'}/pexels-photo-${type === 'vendor' ? '3184460' : '1043471'}.jpeg?auto=compress&cs=tinysrgb&w=100`
    };
    
    setUser(mockUser);
    return true;
  };

  const register = async (name: string, email: string, password: string, type: 'user' | 'vendor'): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: Date.now().toString(),
      name,
      email,
      type,
      avatar: `https://images.pexels.com/photos/${type === 'vendor' ? '3184460' : '1043471'}/pexels-photo-${type === 'vendor' ? '3184460' : '1043471'}.jpeg?auto=compress&cs=tinysrgb&w=100`
    };
    
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User, Device } from '../types';
import { useMockData } from '../hooks/useMockData';

// Helper to get users from localStorage
const getStoredUsers = (): User[] => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
};

interface AppContextType {
  user: User | null;
  devices: Device[];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password_unused: string) => boolean;
  signup: (name: string, email: string, password_unused: string) => boolean;
  logout: () => void;
  toggleDeviceStatus: (deviceId: string) => void;
  toggleAiControl: (deviceId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { devices: initialDevices } = useMockData();
  const [user, setUser] = useState<User | null>(null);
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // This effect runs once on mount to check for a persisted session
  useEffect(() => {
    try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
          const parsedUser: User = JSON.parse(storedUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('currentUser');
    }
    setIsLoading(false);
  }, []);
  
  const login = (email: string): boolean => {
    const users = getStoredUsers();
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string): boolean => {
    const users = getStoredUsers();
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      alert("An account with this email already exists.");
      return false;
    }
    const newUser: User = {
      name,
      email,
      avatarUrl: `https://picsum.photos/seed/${name}/100/100`, // Generate a consistent avatar
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return login(email);
  };
  
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    // The ProtectedRoute component will handle navigation to /login
  };


  const toggleDeviceStatus = (deviceId: string) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, status: device.status === 'On' ? 'Off' : 'On' }
          : device
      )
    );
  };

  const toggleAiControl = (deviceId: string) => {
    setDevices(prevDevices =>
        prevDevices.map(device =>
          device.id === deviceId
            ? { ...device, isAiControlled: !device.isAiControlled }
            : device
        )
      );
  };

  const value = { user, devices, isAuthenticated, isLoading, login, signup, logout, toggleDeviceStatus, toggleAiControl };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

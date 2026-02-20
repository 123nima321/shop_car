import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Car } from '../types/car';

interface CarContextType {
  favorites: string[];
  comparison: string[];
  viewHistory: string[];
  addToFavorites: (carId: string) => void;
  removeFromFavorites: (carId: string) => void;
  toggleFavorite: (carId: string) => void;
  isFavorite: (carId: string) => boolean;
  addToComparison: (carId: string) => void;
  removeFromComparison: (carId: string) => void;
  toggleComparison: (carId: string) => void;
  isInComparison: (carId: string) => boolean;
  clearComparison: () => void;
  addToViewHistory: (carId: string) => void;
}

const CarContext = createContext<CarContextType | undefined>(undefined);

export function CarProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });

  const [comparison, setComparison] = useState<string[]>(() => {
    const stored = localStorage.getItem('comparison');
    return stored ? JSON.parse(stored) : [];
  });

  const [viewHistory, setViewHistory] = useState<string[]>(() => {
    const stored = localStorage.getItem('viewHistory');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('comparison', JSON.stringify(comparison));
  }, [comparison]);

  useEffect(() => {
    localStorage.setItem('viewHistory', JSON.stringify(viewHistory));
  }, [viewHistory]);

  const addToFavorites = useCallback((carId: string) => {
    setFavorites(prev => [...new Set([...prev, carId])]);
  }, []);

  const removeFromFavorites = useCallback((carId: string) => {
    setFavorites(prev => prev.filter(id => id !== carId));
  }, []);

  const toggleFavorite = useCallback((carId: string) => {
    setFavorites(prev => 
      prev.includes(carId) 
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  }, []);

  const isFavorite = useCallback((carId: string) => favorites.includes(carId), [favorites]);

  const addToComparison = useCallback((carId: string) => {
    if (comparison.length >= 4) return; // Max 4 cars for comparison
    setComparison(prev => [...new Set([...prev, carId])]);
  }, [comparison.length]);

  const removeFromComparison = useCallback((carId: string) => {
    setComparison(prev => prev.filter(id => id !== carId));
  }, []);

  const toggleComparison = useCallback((carId: string) => {
    setComparison(prev => {
      if (prev.includes(carId)) {
        return prev.filter(id => id !== carId);
      } else {
        if (prev.length >= 4) return prev; // Max 4 cars
        return [...prev, carId];
      }
    });
  }, []);

  const isInComparison = useCallback((carId: string) => comparison.includes(carId), [comparison]);

  const clearComparison = useCallback(() => {
    setComparison([]);
  }, []);

  const addToViewHistory = useCallback((carId: string) => {
    setViewHistory(prev => {
      const filtered = prev.filter(id => id !== carId);
      return [carId, ...filtered].slice(0, 20); // Keep last 20 viewed
    });
  }, []);

  return (
    <CarContext.Provider value={{
      favorites,
      comparison,
      viewHistory,
      addToFavorites,
      removeFromFavorites,
      toggleFavorite,
      isFavorite,
      addToComparison,
      removeFromComparison,
      toggleComparison,
      isInComparison,
      clearComparison,
      addToViewHistory,
    }}>
      {children}
    </CarContext.Provider>
  );
}

export function useCar() {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCar must be used within CarProvider');
  }
  return context;
}
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type FavoritesContextValue = {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
 
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem('favorites').then((saved) => {
      if (saved) {
        setFavoriteIds(JSON.parse(saved));
      }
    });
  }, []);

  function isFavorite(id: string) {
    return favoriteIds.includes(id);
  }

  function toggleFavorite(id: string) {
    let next: string[];
    if (isFavorite(id)) {
      next = favoriteIds.filter((favId) => favId !== id);
    } else {
      next = [...favoriteIds, id];
    }
    setFavoriteIds(next);
    AsyncStorage.setItem('favorites', JSON.stringify(next));
  }
  
  const value: FavoritesContextValue = {
    favoriteIds,
    isFavorite,
    toggleFavorite,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return ctx;
}

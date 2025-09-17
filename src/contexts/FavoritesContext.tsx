import React, { createContext, useState, useContext, type ReactNode } from 'react';
import type { DataItem } from '../types';

// 1. Definir o tipo para o valor do contexto
interface FavoritesContextType {
  favorites: DataItem[];
  toggleFavorite: (item: DataItem) => void;
  isFavorite: (id: string) => boolean;
}

// 2. Criar o Contexto com um valor padrão (pode ser undefined)
const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// 3. Criar o Provedor (Provider Component)
interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [favorites, setFavorites] = useState<DataItem[]>([]);

  const toggleFavorite = (item: DataItem) => {
    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(fav => fav.id === item.id);
      if (isAlreadyFavorite) {
        return prevFavorites.filter(fav => fav.id !== item.id);
      } else {
        return [...prevFavorites, item];
      }
    });
  };

  const isFavorite = (id: string): boolean => {
    return favorites.some(fav => fav.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// 4. Criar um hook customizado para facilitar o uso do contexto
export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
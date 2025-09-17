import { Card } from '../components/Card';
import { useFavorites } from '../contexts/FavoritesContext';

export const FavoritosPage = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="page-content">
      <h2>Meus Favoritos</h2>
      {favorites.length === 0 ? (
        <p>Você ainda não favoritou nenhum item.</p>
      ) : (
        <div className="grid">
          {favorites.map(item => (
            <Card
              key={item.id}
              item={item}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
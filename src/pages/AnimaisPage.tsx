import data from '../data/dados.json';
import { Card } from '../components/Card';
import { useFavorites } from '../contexts/FavoritesContext';

export const AnimaisPage = () => {
  const { animais } = data;
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="page-content">
      <h2>Animais</h2>
      <div className="grid">
        {animais.map(animal => (
          <Card
            key={animal.id}
            item={animal}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite(animal.id)}
          />
        ))}
      </div>
    </div>
  );
};
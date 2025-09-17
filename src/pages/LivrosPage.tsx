import data from '../data/dados.json';
import { Card } from '../components/Card';
import { useFavorites } from '../contexts/FavoritesContext';

export const LivrosPage = () => {
  const { livros } = data;
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="page-content">
      <h2>Livros</h2>
      <div className="grid">
        {livros.map(livro => (
          <Card
            key={livro.id}
            item={livro}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite(livro.id)}
          />
        ))}
      </div>
    </div>
  );
};
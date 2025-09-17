import data from '../data/dados.json';
import { Card } from '../components/Card';
import { useFavorites } from '../contexts/FavoritesContext';

export const PessoasPage = () => {
  const { pessoas } = data;
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="page-content">
      <h2>Pessoas Notáveis</h2>
      <div className="grid">
        {pessoas.map(pessoa => (
          <Card
            key={pessoa.id}
            item={pessoa}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite(pessoa.id)}
          />
        ))}
      </div>
    </div>
  );
};
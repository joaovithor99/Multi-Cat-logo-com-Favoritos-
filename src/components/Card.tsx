import type { DataItem, Animal, Livro, Pessoa } from '../types';
import './Card.css';

interface CardProps {
  item: DataItem;
  onToggleFavorite: (item: DataItem) => void;
  isFavorite: boolean;
}

// Funções "Type Guard" para ajudar o TypeScript a identificar o tipo do item
const isAnimal = (item: DataItem): item is Animal => 'especie' in item;
const isLivro = (item: DataItem): item is Livro => 'autor' in item;
const isPessoa = (item: DataItem): item is Pessoa => 'nascimento' in item;

export const Card: React.FC<CardProps> = ({ item, onToggleFavorite, isFavorite }) => {
  const renderContent = () => {
    if (isAnimal(item)) {
      return (
        <>
          <img src={item.imagem} alt={item.nome} />
          <h3>{item.nome}</h3>
          <p>Espécie: {item.especie}</p>
        </>
      );
    }
    if (isLivro(item)) {
      return (
        <>
          <img src={item.capa} alt={item.titulo} />
          <h3>{item.titulo}</h3>
          <p>Autor: {item.autor} ({item.ano})</p>
        </>
      );
    }
    if (isPessoa(item)) {
      return (
        <>
          <img src={item.foto} alt={item.nome} />
          <h3>{item.nome}</h3>
          <p>Área: {item.area}</p>
          <p>Nascimento: {new Date(item.nascimento).toLocaleDateString()}</p>
        </>
      );
    }
    return null;
  };

  return (
    <div className="card">
      {renderContent()}
      <button onClick={() => onToggleFavorite(item)}>
        {isFavorite ? '★ Desfavoritar' : '☆ Favoritar'}
      </button>
    </div>
  );
};
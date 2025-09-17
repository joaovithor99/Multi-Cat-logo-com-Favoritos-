import { Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AnimaisPage } from './pages/AnimaisPage';
import { LivrosPage } from './pages/LivrosPage';
import { PessoasPage } from './pages/PessoasPage';
import { FavoritosPage } from './pages/FavoritosPage';

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/animais" />} />
          <Route path="/animais" element={<AnimaisPage />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/pessoas" element={<PessoasPage />} />
          <Route path="/favoritos" element={<FavoritosPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
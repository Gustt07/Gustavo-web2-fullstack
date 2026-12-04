import { Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router';
import './App.css';
import ExerciciosPage from './pages/ExerciciosPage';
import GruposMuscularesPage from './pages/GruposMuscularesPage';
import CadastroPage from './pages/CadastroPage';
import LoginPage from './pages/LoginPage';
import PermissoesPage from './pages/PermissoesPage';
import ProdutosPage from './pages/ProdutosPage';
import ProdutoDetalhePage from './pages/ProdutoDetalhePage';
import UsuariosPage from './pages/UsuariosPage';

function LayoutProtegido() {
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function AreaAdministrativa() {
  if (!['ADMIN', 'DONO'].includes(localStorage.getItem('perfil') ?? '')) {
    return <Navigate to="/grupos-musculares" replace />;
  }
  return <Outlet />;
}

function AreaDoDono() {
  if (localStorage.getItem('perfil') !== 'DONO') {
    return <Navigate to="/grupos-musculares" replace />;
  }
  return <Outlet />;
}

function LayoutAplicacao() {
  const navegar = useNavigate();

  function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('perfil');
    navegar('/login', { replace: true });
  }

  const perfil = localStorage.getItem('perfil') ?? 'ALUNO';
  const equipe = ['ADMIN', 'DONO'].includes(perfil);
  const nomePerfil = perfil === 'DONO' ? 'Dono' : perfil === 'ADMIN' ? 'Administrador' : 'Aluno';

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="hero-tag">Gestão de exercícios • Academia</p>
        <div className="hero-heading">
          <div>
            <h1>WebGym</h1>
            <p className="hero-subtitle">Seu treino organizado, um exercício de cada vez.</p>
          </div>
          <div className="hero-actions">
            <span className="usuario-atual">{localStorage.getItem('username')} · {nomePerfil}</span>
            <button className="botao-secundario" onClick={sair}>Sair</button>
          </div>
        </div>
      </header>

      <nav className="menu-principal" aria-label="Navegação principal">
        <NavLink to="/grupos-musculares">Grupos musculares</NavLink>
        <NavLink to="/exercicios">Treinos</NavLink>
        <NavLink to="/produtos">Produtos</NavLink>
        {equipe && (
          <div className="menu-admin">
            <span>Equipe</span>
            <NavLink to="/usuarios">Usuários</NavLink>
            {perfil === 'DONO' && <NavLink to="/permissoes">Permissões</NavLink>}
          </div>
        )}
      </nav>

      <div className="sections-grid">
        <Outlet />
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route element={<LayoutProtegido />}>
        <Route element={<LayoutAplicacao />}>
          <Route index element={<Navigate to="/grupos-musculares" replace />} />
          <Route path="grupos-musculares" element={<GruposMuscularesPage />} />
          <Route path="exercicios" element={<ExerciciosPage />} />
          <Route path="produtos" element={<ProdutosPage />} />
          <Route path="produtos/:id" element={<ProdutoDetalhePage />} />
          <Route element={<AreaAdministrativa />}>
            <Route path="usuarios" element={<UsuariosPage />} />
          </Route>
          <Route element={<AreaDoDono />}>
            <Route path="permissoes" element={<PermissoesPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

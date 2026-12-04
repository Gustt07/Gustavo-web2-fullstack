import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import SenhaInput from '../components/SenhaInput';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { TokenResponse } from '../types/Auth';

function LoginPage() {
  const location = useLocation();
  const dadosCadastro = location.state as { mensagemCadastro?: string; username?: string } | null;
  const [username, setUsername] = useState(dadosCadastro?.username ?? '');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const mensagem = dadosCadastro?.mensagemCadastro ?? '';
  const [carregando, setCarregando] = useState(false);
  const navegar = useNavigate();

  if (localStorage.getItem('token')) {
    return <Navigate to="/grupos-musculares" replace />;
  }

  async function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      const resposta = await api.post<TokenResponse>('/auth/login', { username, senha });
      localStorage.setItem('token', resposta.data.token);
      localStorage.setItem('username', resposta.data.username);
      localStorage.setItem('perfil', resposta.data.perfil);
      navegar('/grupos-musculares', { replace: true });
    } catch (erroLogin) {
      setErro(errorMessage(erroLogin, 'Não foi possível entrar. Confira seus dados.'));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-card">
        <p className="hero-tag">WebGym • Gestão de exercícios</p>
        <h1>Entrar</h1>
        <p>Acesse o painel para organizar os exercícios da academia.</p>
        <form onSubmit={entrar}>
          <label>
            Usuário
            <input autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
          </label>
          <label>
            Senha
            <SenhaInput autoComplete="current-password" value={senha} onChange={(event) => setSenha(event.target.value)} required />
          </label>
          {mensagem && <p className="sucesso" role="status">{mensagem}</p>}
          {erro && <p className="erro" role="alert">{erro}</p>}
          <button type="submit" disabled={carregando}>{carregando ? 'Entrando…' : 'Entrar'}</button>
        </form>
        <nav className="auth-links" aria-label="Opções da conta">
          <Link to="/cadastro">Criar conta</Link>
        </nav>
      </section>
    </main>
  );
}

export default LoginPage;

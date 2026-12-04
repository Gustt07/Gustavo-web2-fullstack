import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import SenhaInput from '../components/SenhaInput';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';

function CadastroPage() {
  const [nome, setNome] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const navegar = useNavigate();

  if (localStorage.getItem('token')) {
    return <Navigate to="/grupos-musculares" replace />;
  }

  async function cadastrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro('');
    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.');
      return;
    }

    setCarregando(true);
    try {
      await api.post<{ mensagem: string }>('/auth/registrar', {
        nome,
        username,
        email,
        senha,
      });
      navegar('/login', {
        replace: true,
        state: {
          mensagemCadastro: 'Conta criada. Entre com o nome de usuário e a senha cadastrados.',
          username: username.trim(),
        },
      });
    } catch (erroCadastro) {
      setErro(errorMessage(erroCadastro, 'Não foi possível criar a conta.'));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-card">
        <p className="hero-tag">WebGym • Gestão de exercícios</p>
        <h1>Criar conta</h1>
        <p>Cadastre seus dados para acessar o painel da academia.</p>
        <form onSubmit={cadastrar}>
          <label>
            Nome
            <input autoComplete="name" value={nome} onChange={(event) => setNome(event.target.value)} required />
          </label>
          <label>
            Nome de usuário
            <input autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
          </label>
          <label>
            E-mail
            <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Senha (mínimo 8 caracteres)
            <SenhaInput autoComplete="new-password" minLength={8} value={senha} onChange={(event) => setSenha(event.target.value)} required />
          </label>
          <label>
            Confirmar senha
            <SenhaInput autoComplete="new-password" minLength={8} value={confirmarSenha} onChange={(event) => setConfirmarSenha(event.target.value)} required />
          </label>
          {erro && <p className="erro" role="alert">{erro}</p>}
          <button type="submit" disabled={carregando}>{carregando ? 'Cadastrando…' : 'Cadastrar'}</button>
        </form>
        <nav className="auth-links" aria-label="Opções da conta">
          <Link to="/login">Já tenho conta · Entrar</Link>
        </nav>
      </section>
    </main>
  );
}

export default CadastroPage;

import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Usuario } from '../types/Usuario';

function nomePerfil(perfil: Usuario['perfil']) {
  if (perfil === 'DONO') return 'Dono da aplicação';
  if (perfil === 'ADMIN') return 'Administrador';
  return 'Aluno';
}

function PermissoesPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvandoId, setSalvandoId] = useState<number | null>(null);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');

  const carregarUsuarios = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const resposta = await api.get<Usuario[]>('/usuarios');
      setUsuarios(resposta.data);
    } catch (erroAoCarregar) {
      setErro(errorMessage(erroAoCarregar, 'Não foi possível carregar as contas.'));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregarUsuarios();
  }, [carregarUsuarios]);

  async function alterarPerfil(usuario: Usuario, perfil: 'ADMIN' | 'ALUNO') {
    setErro('');
    setMensagem('');
    setSalvandoId(usuario.id);
    try {
      const resposta = await api.put<Usuario>(`/usuarios/${usuario.id}/perfil`, { perfil });
      setUsuarios((atuais) => atuais.map((atual) => atual.id === usuario.id ? resposta.data : atual));
      setMensagem(`Perfil de ${usuario.nome} atualizado para ${nomePerfil(perfil)}. A pessoa deve entrar novamente para usar o novo acesso.`);
    } catch (erroAoSalvar) {
      setErro(errorMessage(erroAoSalvar, 'Não foi possível alterar o perfil dessa conta.'));
    } finally {
      setSalvandoId(null);
    }
  }

  return (
    <section className="panel page-panel">
      <div className="page-heading">
        <span className="eyebrow">Acesso às ferramentas da academia</span>
        <h2>Perfis e permissões</h2>
        <p>O dono controla quais contas são de alunos e quais pertencem à equipe de administração.</p>
      </div>

      <div className="role-explainer">
        <div><strong>Dono da aplicação</strong><span>Administra contas e perfis. O dono principal não pode ser rebaixado aqui.</span></div>
        <div><strong>Administrador</strong><span>Profissional da equipe: gerencia produtos, exercícios e grupos musculares.</span></div>
        <div><strong>Aluno</strong><span>Consulta treinos, grupos musculares e produtos, sem alterar cadastros.</span></div>
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}
      {mensagem && <p className="sucesso" role="status">{mensagem}</p>}
      {carregando ? <p className="estado-vazio">Carregando contas…</p> : usuarios.length === 0 ? (
        <p className="estado-vazio">Nenhuma conta cadastrada.</p>
      ) : (
        <div className="role-user-list">
          {usuarios.map((usuario) => (
            <article className="role-user-card" key={usuario.id}>
              <div>
                <strong>{usuario.nome}</strong>
                <span>@{usuario.username} · {usuario.email}</span>
              </div>
              <label>
                Perfil de acesso
                <select
                  value={usuario.perfil}
                  disabled={usuario.perfil === 'DONO' || salvandoId === usuario.id}
                  onChange={(event) => void alterarPerfil(usuario, event.target.value as 'ADMIN' | 'ALUNO')}
                >
                  {usuario.perfil === 'DONO' && <option value="DONO">Dono da aplicação</option>}
                  <option value="ADMIN">Administrador</option>
                  <option value="ALUNO">Aluno</option>
                </select>
              </label>
              {salvandoId === usuario.id && <span className="role-saving">Salvando…</span>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default PermissoesPage;

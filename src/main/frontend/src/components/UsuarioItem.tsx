import type { Usuario } from '../types/Usuario';

export default function UsuarioItem({ usuario }: { usuario: Usuario }) {
  const perfil = usuario.perfil === 'DONO' ? 'Dono' : usuario.perfil === 'ADMIN' ? 'Administrador' : 'Aluno';
  return <div><strong>{usuario.nome}</strong> <span>({usuario.username}) — {usuario.email} · {perfil}</span></div>;
}

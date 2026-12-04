import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import api, { apiOrigin } from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { GrupoMuscular } from '../types/GrupoMuscular';

interface Props {
  grupoEditando: GrupoMuscular | null;
  onGrupoSalvo: () => void;
}

function GrupoMuscularForm({ grupoEditando, onGrupoSalvo }: Props) {
  const [nome, setNome] = useState(grupoEditando?.nome ?? '');
  const [descricao, setDescricao] = useState(grupoEditando?.descricao ?? '');
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [previewArquivo, setPreviewArquivo] = useState('');
  const [removerMidia, setRemoverMidia] = useState(false);
  const [idSalvo, setIdSalvo] = useState<number | null>(null);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const campoArquivo = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (previewArquivo) URL.revokeObjectURL(previewArquivo);
  }, [previewArquivo]);

  function selecionarArquivo(file: File | null) {
    if (previewArquivo) URL.revokeObjectURL(previewArquivo);
    setPreviewArquivo(file ? URL.createObjectURL(file) : '');
    setArquivo(file);
    setRemoverMidia(false);
  }

  async function salvar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro('');
    setSalvando(true);
    let dadosSalvos = Boolean(grupoEditando || idSalvo);
    try {
      const dados = { nome, descricao };
      let grupoId = grupoEditando?.id ?? idSalvo;
      if (grupoId) {
        await api.put(`/grupos-musculares/${grupoId}`, dados);
      } else {
        const resposta = await api.post<GrupoMuscular>('/grupos-musculares', dados);
        grupoId = resposta.data.id;
        setIdSalvo(grupoId);
        dadosSalvos = true;
      }

      if (arquivo && grupoId) {
        const formulario = new FormData();
        formulario.append('arquivo', arquivo);
        await api.put(`/grupos-musculares/${grupoId}/midia`, formulario);
      } else if (removerMidia && grupoId) {
        await api.delete(`/grupos-musculares/${grupoId}/midia`);
      }

      if (!grupoEditando) {
        setNome('');
        setDescricao('');
        setIdSalvo(null);
      }
      selecionarArquivo(null);
      setRemoverMidia(false);
      if (campoArquivo.current) campoArquivo.current.value = '';
      onGrupoSalvo();
    } catch (erroAoSalvar) {
      const mensagem = errorMessage(erroAoSalvar, 'Não foi possível salvar o grupo muscular.');
      setErro(dadosSalvos && arquivo
        ? `Os dados do grupo foram salvos, mas a imagem/GIF não foi enviado: ${mensagem}. Tente salvar novamente para reenviar o arquivo.`
        : mensagem);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={salvar}>
      <fieldset disabled={salvando}>
        <label>
          Nome
          <input value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Ex.: Peito" required />
        </label>
        <label>
          Descrição
          <textarea value={descricao} onChange={(event) => setDescricao(event.target.value)} placeholder="Descrição do grupo muscular" rows={3} />
        </label>
        <label>
          Imagem ou GIF do grupo muscular (opcional)
          <input
            ref={campoArquivo}
            type="file"
            accept="image/gif,image/png,image/jpeg,image/webp,.gif,.png,.jpg,.jpeg,.webp"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              if (file && file.size > 10 * 1024 * 1024) {
                selecionarArquivo(null);
                setErro('O arquivo deve ter no máximo 10 MB.');
                event.target.value = '';
                return;
              }
              setErro('');
              selecionarArquivo(file);
            }}
          />
        </label>
        <p className="media-help">GIF, PNG, JPG ou WebP · até 10 MB.</p>
        {previewArquivo ? (
          <figure className="catalog-media-preview">
            <img src={previewArquivo} alt="Prévia da imagem ou GIF selecionado" />
            <figcaption>{arquivo?.name}</figcaption>
          </figure>
        ) : grupoEditando?.midiaUrl && !removerMidia ? (
          <figure className="catalog-media-preview">
            <img src={`${apiOrigin}${grupoEditando.midiaUrl}`} alt={`Imagem atual do grupo ${grupoEditando.nome}`} />
            <figcaption>Arquivo atual · {grupoEditando.midiaUrl.split('/').pop()}</figcaption>
          </figure>
        ) : null}
        {grupoEditando?.midiaUrl && !arquivo && (
          <button className="botao-secundario media-remove-button" type="button" onClick={() => setRemoverMidia(!removerMidia)}>
            {removerMidia ? 'Manter imagem/GIF atual' : 'Remover imagem/GIF atual'}
          </button>
        )}
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="acoes">
          <button type="submit">{salvando ? 'Salvando…' : idSalvo ? 'Finalizar cadastro' : grupoEditando ? 'Salvar alterações' : 'Cadastrar grupo'}</button>
          {grupoEditando && <button type="button" className="botao-secundario" onClick={onGrupoSalvo}>Cancelar</button>}
        </div>
      </fieldset>
    </form>
  );
}

export default GrupoMuscularForm;

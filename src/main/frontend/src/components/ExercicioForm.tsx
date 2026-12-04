import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import api, { apiOrigin } from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Exercicio, NivelDificuldade } from '../types/Exercicio';
import type { GrupoMuscular } from '../types/GrupoMuscular';

interface Props {
  grupos: GrupoMuscular[];
  exercicioEditando: Exercicio | null;
  onExercicioSalvo: () => void;
}

function ExercicioForm({ grupos, exercicioEditando, onExercicioSalvo }: Props) {
  const [nome, setNome] = useState(exercicioEditando?.nome ?? '');
  const [descricao, setDescricao] = useState(exercicioEditando?.descricao ?? '');
  const [nivelDificuldade, setNivelDificuldade] = useState<NivelDificuldade>(exercicioEditando?.nivelDificuldade ?? 'FACIL');
  const [grupoId, setGrupoId] = useState(String(exercicioEditando?.grupoMuscular.id ?? ''));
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
    let dadosSalvos = Boolean(exercicioEditando || idSalvo);
    try {
      const dados = {
        nome,
        descricao,
        nivelDificuldade,
        grupoMuscular: { id: Number(grupoId) },
      };
      let exercicioId = exercicioEditando?.id ?? idSalvo;
      if (exercicioId) {
        await api.put(`/exercicios/${exercicioId}`, dados);
      } else {
        const resposta = await api.post<Exercicio>('/exercicios', dados);
        exercicioId = resposta.data.id;
        setIdSalvo(exercicioId);
        dadosSalvos = true;
      }

      if (arquivo && exercicioId) {
        const formulario = new FormData();
        formulario.append('arquivo', arquivo);
        await api.put(`/exercicios/${exercicioId}/midia`, formulario);
      } else if (removerMidia && exercicioId) {
        await api.delete(`/exercicios/${exercicioId}/midia`);
      }

      if (!exercicioEditando) {
        setNome('');
        setDescricao('');
        setNivelDificuldade('FACIL');
        setGrupoId('');
        setIdSalvo(null);
      }
      selecionarArquivo(null);
      setRemoverMidia(false);
      if (campoArquivo.current) campoArquivo.current.value = '';
      onExercicioSalvo();
    } catch (erroAoSalvar) {
      const mensagem = errorMessage(erroAoSalvar, 'Não foi possível salvar o exercício.');
      setErro(dadosSalvos && arquivo
        ? `Os dados do exercício foram salvos, mas a imagem/GIF não foi enviado: ${mensagem}. Tente salvar novamente para reenviar o arquivo.`
        : mensagem);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={salvar}>
      <fieldset disabled={salvando || grupos.length === 0}>
        <label>
          Nome
          <input value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Ex.: Supino reto" required />
        </label>
        <label>
          Descrição
          <textarea value={descricao} onChange={(event) => setDescricao(event.target.value)} placeholder="Como executar o exercício" rows={3} />
        </label>
        <label>
          Nível de dificuldade
          <select value={nivelDificuldade} onChange={(event) => setNivelDificuldade(event.target.value as NivelDificuldade)}>
            <option value="FACIL">Fácil</option>
            <option value="MEDIO">Médio</option>
            <option value="DIFICIL">Difícil</option>
          </select>
        </label>
        <label>
          Grupo muscular
          <select value={grupoId} onChange={(event) => setGrupoId(event.target.value)} required>
            <option value="" disabled>Selecione um grupo</option>
            {grupos.map((grupo) => <option key={grupo.id} value={grupo.id}>{grupo.nome}</option>)}
          </select>
        </label>
        <label>
          Imagem ou GIF de demonstração (opcional)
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
        <p className="media-help">GIF, PNG, JPG ou WebP · até 10 MB. O GIF permanece animado na ficha.</p>
        {previewArquivo ? (
          <figure className="catalog-media-preview">
            <img src={previewArquivo} alt="Prévia da imagem ou GIF selecionado" />
            <figcaption>{arquivo?.name}</figcaption>
          </figure>
        ) : exercicioEditando?.midiaUrl && !removerMidia ? (
          <figure className="catalog-media-preview">
            <img src={`${apiOrigin}${exercicioEditando.midiaUrl}`} alt={`Demonstração atual: ${exercicioEditando.nome}`} />
            <figcaption>Arquivo atual · {exercicioEditando.midiaUrl.split('/').pop()}</figcaption>
          </figure>
        ) : null}
        {exercicioEditando?.midiaUrl && !arquivo && (
          <button className="botao-secundario media-remove-button" type="button" onClick={() => setRemoverMidia(!removerMidia)}>
            {removerMidia ? 'Manter imagem/GIF atual' : 'Remover imagem/GIF atual'}
          </button>
        )}
        {erro && <p className="erro" role="alert">{erro}</p>}
        {grupos.length === 0 && <p>Cadastre um grupo muscular antes de incluir exercícios.</p>}
        <div className="acoes">
          <button type="submit">{salvando ? 'Salvando…' : idSalvo ? 'Finalizar cadastro' : exercicioEditando ? 'Salvar alterações' : 'Cadastrar exercício'}</button>
          {exercicioEditando && <button type="button" className="botao-secundario" onClick={onExercicioSalvo}>Cancelar</button>}
        </div>
      </fieldset>
    </form>
  );
}

export default ExercicioForm;

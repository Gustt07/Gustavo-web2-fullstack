package br.ueg.trindade.gustavo_web2_fullstack.config;

import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import br.ueg.trindade.gustavo_web2_fullstack.model.Exercicio;
import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;
import br.ueg.trindade.gustavo_web2_fullstack.model.NivelDificuldade;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ExercicioRepository;
import br.ueg.trindade.gustavo_web2_fullstack.repository.GrupoMuscularRepository;

@Component
public class CatalogoAcademiaInitializer implements CommandLineRunner {

    private static final Set<String> EXERCICIOS_DO_CATALOGO_ANTERIOR = Set.of(
            "Supino reto com barra", "Supino inclinado com halteres", "Crucifixo na máquina",
            "Tríceps na corda", "Tríceps francês", "Puxada frontal na polia",
            "Remada curvada com barra", "Remada baixa", "Face pull", "Puxada neutra",
            "Rosca direta com barra", "Rosca martelo", "Agachamento livre",
            "Levantamento terra romeno", "Leg press", "Mesa flexora", "Cadeira flexora",
            "Cadeira extensora", "Hip thrust", "Agachamento búlgaro", "Panturrilha em pé",
            "Panturrilha sentada", "Desenvolvimento com halteres", "Elevação lateral",
            "Elevação posterior no cabo", "Prancha", "Abdominal crunch",
            "Abdução de quadril", "Dead bug");

    private final GrupoMuscularRepository grupoRepository;
    private final ExercicioRepository exercicioRepository;

    public CatalogoAcademiaInitializer(GrupoMuscularRepository grupoRepository,
            ExercicioRepository exercicioRepository) {
        this.grupoRepository = grupoRepository;
        this.exercicioRepository = exercicioRepository;
    }

    @Override
    public void run(String... args) {
        List<GrupoExemplo> catalogo = catalogoInicial();
        Set<String> nomesAtuais = catalogo.stream()
                .flatMap(grupo -> grupo.exercicios().stream())
                .map(exercicio -> normalizar(exercicio.nome()))
                .collect(Collectors.toSet());

        migrarCatalogoAnterior(nomesAtuais);

        for (GrupoExemplo exemplo : catalogo) {
            GrupoMuscular grupo = grupoRepository.findByNomeIgnoreCase(exemplo.nome())
                    .orElseGet(() -> criarGrupo(exemplo.nome(), exemplo.descricao()));

            for (ExercicioExemplo movimento : exemplo.exercicios()) {
                if (exercicioRepository.existsByNomeIgnoreCase(movimento.nome())) {
                    continue;
                }

                Exercicio exercicio = new Exercicio();
                exercicio.setNome(movimento.nome());
                exercicio.setDescricao(movimento.descricao());
                exercicio.setNivelDificuldade(movimento.dificuldade());
                exercicio.setGrupoMuscular(grupo);
                exercicioRepository.save(exercicio);
            }
        }
    }

    private void migrarCatalogoAnterior(Set<String> nomesAtuais) {
        Set<String> nomesLegados = new HashSet<>();
        EXERCICIOS_DO_CATALOGO_ANTERIOR.stream()
                .map(this::normalizar)
                .forEach(nomesLegados::add);

        for (Exercicio exercicio : exercicioRepository.findAll()) {
            String nome = normalizar(exercicio.getNome());
            if (nomesLegados.contains(nome) && !nomesAtuais.contains(nome)) {
                exercicioRepository.delete(exercicio);
            }
        }

        for (String nomeGrupo : List.of("Posterior de coxa", "Panturrilhas")) {
            grupoRepository.findByNomeIgnoreCase(nomeGrupo).ifPresent(grupo -> {
                if (!exercicioRepository.existsByGrupoMuscular_Id(grupo.getId())) {
                    grupoRepository.delete(grupo);
                }
            });
        }
    }

    private String normalizar(String nome) {
        return nome.trim().toLowerCase(Locale.ROOT);
    }

    private GrupoMuscular criarGrupo(String nome, String descricao) {
        GrupoMuscular grupo = new GrupoMuscular();
        grupo.setNome(nome);
        grupo.setDescricao(descricao);
        return grupoRepository.save(grupo);
    }

    private List<GrupoExemplo> catalogoInicial() {
        return List.of(
                new GrupoExemplo("Peitoral", "Empurradas e movimentos de aproximação dos braços.", List.of(
                        ex("Supino inclinado com halteres", "Empurrada inclinada com dois halteres.", NivelDificuldade.MEDIO),
                        ex("Crucifixo na máquina", "Adução dos braços com controle na máquina.", NivelDificuldade.FACIL),
                        ex("Crucifixo declinado com halteres", "Abertura dos braços em banco declinado.", NivelDificuldade.MEDIO))),
                new GrupoExemplo("Costas", "Puxadas e remadas para a região dorsal e a parte média das costas.", List.of(
                        ex("Remada curvada com halteres", "Remada inclinada segurando halteres e mantendo o tronco firme.", NivelDificuldade.MEDIO),
                        ex("Remada ajoelhada na polia", "Remada na polia iniciada de joelhos, com o tronco estável.", NivelDificuldade.FACIL),
                        ex("Remada unilateral com kettlebell", "Remada de um lado por vez com kettlebell e apoio no banco.", NivelDificuldade.MEDIO),
                        ex("Barra fixa", "Puxada do peso corporal em uma barra fixa.", NivelDificuldade.DIFICIL),
                        ex("Puxada supinada na polia", "Puxada vertical com as palmas voltadas para o corpo.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Bíceps", "Flexão do cotovelo com diferentes posições e pegadas.", List.of(
                        ex("Rosca concentrada", "Rosca unilateral sentada com o cotovelo apoiado na parte interna da coxa.", NivelDificuldade.FACIL),
                        ex("Rosca martelo", "Flexão do cotovelo com pegada neutra e trajetória cruzada.", NivelDificuldade.FACIL),
                        ex("Rosca direta com halteres", "Flexão dos cotovelos em pé usando um halter em cada mão.", NivelDificuldade.FACIL),
                        ex("Rosca spider com barra EZ", "Rosca com o peito apoiado em banco inclinado e barra EZ.", NivelDificuldade.MEDIO),
                        ex("Rosca inclinada com halteres", "Rosca sentada em banco inclinado com os braços ao lado do corpo.", NivelDificuldade.MEDIO))),
                new GrupoExemplo("Ombros", "Elevações e remadas para os músculos dos ombros.", List.of(
                        ex("Remada alta com barra EZ", "Elevação da barra próxima ao corpo até uma altura confortável.", NivelDificuldade.MEDIO),
                        ex("Elevação lateral deitada", "Elevação lateral de um braço de cada vez em posição deitada.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Tríceps", "Extensão unilateral do cotovelo na polia.", List.of(
                        ex("Tríceps unilateral na polia", "Extensão de um braço por vez com o pegador da polia alta.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Quadríceps", "Agachamentos e passadas com foco na parte anterior das pernas.", List.of(
                        ex("Afundo reverso com barra", "Passada para trás com barra apoiada sobre a parte alta das costas.", NivelDificuldade.MEDIO),
                        ex("Agachamento frontal", "Agachamento com a barra apoiada à frente dos ombros.", NivelDificuldade.DIFICIL),
                        ex("Agachamento unilateral no caixote", "Agachamento em uma perna até tocar um banco ou caixote.", NivelDificuldade.DIFICIL),
                        ex("Agachamento frontal no Smith", "Agachamento frontal guiado pela máquina Smith.", NivelDificuldade.MEDIO))),
                new GrupoExemplo("Glúteos", "Extensão do quadril e estabilidade lateral da pelve.", List.of(
                        ex("Caminhada lateral com elástico", "Passos laterais mantendo tensão contínua no elástico.", NivelDificuldade.FACIL),
                        ex("Ponte de glúteos", "Elevação do quadril deitado no chão.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Core", "Movimentos de flexão e estabilidade do tronco.", List.of(
                        ex("Ab wheel rollout", "Extensão controlada do tronco com uma roda abdominal.", NivelDificuldade.DIFICIL),
                        ex("Crunch no domo de equilíbrio", "Flexão do tronco com a lombar apoiada em um domo.", NivelDificuldade.FACIL),
                        ex("Elevação de joelhos no banco", "Flexão do quadril sentado na borda de um banco.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Mobilidade", "Movimentos leves para mobilizar a coluna e preparar o corpo.", List.of(
                        ex("Gato-vaca", "Alternância suave entre arredondar e estender a coluna em quatro apoios.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Condicionamento", "Movimentos cíclicos para elevar a frequência cardíaca.", List.of(
                        ex("Escalador", "Alternância das pernas em posição de prancha alta.", NivelDificuldade.MEDIO),
                        ex("Remo ergométrico", "Sequência de empurrada com as pernas e puxada do cabo no remo.", NivelDificuldade.FACIL),
                        ex("Corrida", "Corrida em ritmo ajustado à capacidade da pessoa.", NivelDificuldade.FACIL))),
                new GrupoExemplo("Corpo inteiro", "Movimento composto que combina agachamento e empurrada acima da cabeça.", List.of(
                        ex("Thruster com barra", "Agachamento frontal seguido de empurrada da barra acima da cabeça.", NivelDificuldade.DIFICIL))));
    }

    private ExercicioExemplo ex(String nome, String descricao, NivelDificuldade dificuldade) {
        return new ExercicioExemplo(nome, descricao, dificuldade);
    }

    private record GrupoExemplo(String nome, String descricao, List<ExercicioExemplo> exercicios) {
    }

    private record ExercicioExemplo(String nome, String descricao, NivelDificuldade dificuldade) {
    }
}

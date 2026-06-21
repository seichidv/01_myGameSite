package com.gamingatelier.backend.bootstrap;

import com.gamingatelier.backend.model.Post;
import com.gamingatelier.backend.repository.PostRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataBootstrap implements CommandLineRunner {

    private final PostRepository postRepository;

    public DataBootstrap(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public void run(String... args) {
        if (postRepository.count() > 0) {
            return;
        }

        LocalDateTime now = LocalDateTime.now();
        LocalDate date = LocalDate.of(2019, 5, 28);

        List<Post> posts = List.of(
                buildPost("make-room-for-growth",
                        "Make Room For Growth",
                        date,
                        "Por que os melhores mecanismos sao frequentemente os que cortamos, " +
                                "e o que isso ensina sobre design com restraint.",
                        List.of(
                                "Todo prototipo comeca lotado. Regras extras, componentes extras, " +
                                        "jeitos extras de vencer — parece generoso, mas raramente funciona bem na mesa. " +
                                        "Crescimento no design geralmente significa subtracao antes da adicao: " +
                                        "criar espaco para que os mecanismos que importam possam respirar.",
                                "Testamos isso do jeito dificil, jogando a mesma versao dezenas de vezes " +
                                        "e observando onde a atencao se dispersa. A solucao quase nunca e uma nova regra. " +
                                        "E remover a que esta competindo silenciosamente pelo foco do jogador.",
                                "Um sistema mais limpo nao e um mais simples — e um em que cada peca " +
                                        "justifica seu lugar. Esse e o padrao que aplicamos a cada lancamento " +
                                        "antes que ele chegue a uma prateleira."
                        ),
                        "Lamp", "sand", "studio-desk-lamp.jpg", now),

                buildPost("turn-intention-into-action",
                        "Turn Intention Into Action",
                        date,
                        "Por dentro do ritual de playtesting que transforma uma ideia bruta " +
                                "num conjunto de regras que vale a pena imprimir.",
                        List.of(
                                "Uma ideia no papel e uma regra que sobrevive ao contato com jogadores " +
                                        "reais sao duas coisas muito diferentes. A distancia entre elas se fecha " +
                                        "um playtest por vez, com anotacoes honestas sobre o que nao funcionou.",
                                "Estabelecemos um criterio simples para cada sessao: a mesa se inclinou " +
                                        "pra frente? Confusao e dado, frustracao e dado, a longa pausa antes de " +
                                        "alguem fazer um movimento e dado. Nada disso e fracasso — e o material " +
                                        "com que moldamos o proximo rascunho.",
                                "O momentum vem de aparecer na mesa repetidamente, nao de esperar as " +
                                        "regras parecerem prontas. Raramente estao, ate o momento em que estao certas."
                        ),
                        "NotebookPen", "stone", "studio-notebook.jpg", now),

                buildPost("small-steps-create-big-shifts",
                        "Small Steps Create Big Shifts",
                        date,
                        "Como uma unica troca de componente — um token, uma carta, uma linha " +
                                "de texto de regras — pode mudar a sensacao geral de um jogo.",
                        List.of(
                                "Designers tendem a buscar grandes mudancas quando um jogo nao esta " +
                                        "funcionando: novas fases, novas condicoes de vitoria, um tema totalmente " +
                                        "novo. Frequentemente a solucao real e menor do que isso, e facil de " +
                                        "ignorar porque parece pequena demais para importar.",
                                "Vimos um unico token mudar como uma mesa inteira le o tabuleiro. " +
                                        "Vimos uma regra reformulada eliminar uma hora de regras-lawyering. " +
                                        "Precisao supera reforma mais frequentemente do que esperavamos " +
                                        "quando comecamos.",
                                "Essa e a disciplina por tras de cada lancamento: proteger as pequenas " +
                                        "decisoes com o mesmo cuidado das grandes, porque os jogadores sentem as duas."
                        ),
                        "Boxes", "ink", "studio-components.jpg", now),

                buildPost("redefine-success",
                        "Redefine Success",
                        date,
                        "Um jogo terminado nao e o que tem mais conteudo — e o que os " +
                                "jogadores continuam voltando pra mesa.",
                        List.of(
                                "E tentador medir um lancamento pelo que contem: expansoes, modos, " +
                                        "miniaturas, horas de conteudo. Nada disso importa se o loop central " +
                                        "nao merece uma segunda sessao.",
                                "Medimos sucesso por replay, nao por inventario. Uma caixa que e " +
                                        "tirada da prateleira no proximo fim de semana fez seu trabalho de " +
                                        "um jeito que um livro de regras mais longo nunca vai fazer.",
                                "Esse padrao molda tudo upstream — o que cortamos, o que mantemos, " +
                                        "e o que estamos dispostos a passar mais seis meses refinando antes de " +
                                        "enviar."
                        ),
                        "Flower2", "sand", "studio-still-life.jpg", now)
        );

        postRepository.saveAll(posts);
        System.out.println(">>> DataBootstrap: " + posts.size() + " posts inseridos no banco.");
    }

    private Post buildPost(String slug, String title, LocalDate date,
                            String excerpt, List<String> paragraphs,
                            String icon, String tone, String imageLabel,
                            LocalDateTime now) {
        Post p = new Post();
        p.setSlug(slug);
        p.setTitle(title);
        p.setDate(date);
        p.setExcerpt(excerpt);
        p.setContent(String.join("\n\n", paragraphs));
        p.setIcon(icon);
        p.setTone(tone);
        p.setImageLabel(imageLabel);
        p.setCreatedAt(now);
        return p;
    }
}

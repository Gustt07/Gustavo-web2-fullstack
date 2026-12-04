package br.ueg.trindade.gustavo_web2_fullstack.config;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.gustavo_web2_fullstack.model.Produto;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ProdutoRepository;

@Component
public class CatalogoProdutosInitializer implements CommandLineRunner {

    private final ProdutoRepository produtoRepository;

    public CatalogoProdutosInitializer(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        renomearProdutosLegados();

        for (Produto produto : produtoRepository.findAll()) {
            boolean alterado = false;
            if (produto.getCategoria() == null || produto.getCategoria().isBlank()) {
                produto.setCategoria("Outros");
                alterado = true;
            }
            if (produto.getQuantidadeEstoque() == null) {
                produto.setQuantidadeEstoque(0);
                alterado = true;
            }
            if (alterado) {
                produtoRepository.save(produto);
            }
        }

        for (ProdutoExemplo exemplo : produtosIniciais()) {
            Produto produto = buscarProdutoExemplo(exemplo.nome());
            produto.setNome(exemplo.nome());
            produto.setDescricao(exemplo.descricao());
            produto.setDescricaoDetalhada(exemplo.descricaoDetalhada());
            produto.setCategoria(exemplo.categoria());
            produto.setPreco(new BigDecimal(exemplo.preco()));
            produto.setQuantidadeEstoque(exemplo.estoque());
            if (exemplo.midiaUrl() != null) {
                produto.setMidiaUrl(exemplo.midiaUrl());
            }
            produtoRepository.save(produto);
        }
    }

    private void renomearProdutosLegados() {
        Map.ofEntries(
                Map.entry("Whey Protein Concentrado 900 g", "Whey 100% Probiótica Hiper 900 g"),
                Map.entry("Whey Protein Concentrado 1,8 kg", "Whey Protein Growth 80% Chocolate 1 kg"),
                Map.entry("Whey Protein Isolado 900 g", "Whey Nutrata W100 Concentrado 900 g"),
                Map.entry("Whey Protein Hidrolisado 900 g", "Whey Protein Soldiers Chocolate 1 kg"),
                Map.entry("Blend de Proteínas 900 g", "Whey Power One Morango 900 g"),
                Map.entry("Creatina Monohidratada 300 g", "Creatina DUX Monohidratada 300 g"),
                Map.entry("Creatina Monohidratada 500 g", "Creatina Darkness 100% 300 g"),
                Map.entry("Creatina Creapure 250 g", "Creatina Vitafor Pura 300 g"),
                Map.entry("Pré-treino Energy 300 g", "Pré-treino Haze Hardcore 300 g"),
                Map.entry("Pré-treino sem cafeína 250 g", "Pré-treino DUX Pink Limonade 300 g"),
                Map.entry("Pré-treino em cápsulas 60 un.", "Pré-treino Hórus Max Titanium 150 g"),
                Map.entry("Termogênico 60 cápsulas", "Termogênico Oxy 3 Fire 60 cápsulas"),
                Map.entry("Termogênico Cafeína 120 cápsulas", "Termogênico Slin Nutraway 60 cápsulas"),
                Map.entry("BCAA 240 g", "BCAA Integralmedica Maracujá 200 g"),
                Map.entry("Multivitamínico 60 comprimidos", "Multivitamínico Wedy 60 cápsulas"),
                Map.entry("Pasta de amendoim 1 kg", "Pasta de amendoim Power One 1 kg"),
                Map.entry("Coqueteleira 600 ml", "Coqueteleira Integralmédica 600 ml"),
                Map.entry("Kit de faixas elásticas", "Kit de faixas elásticas extensor 5 peças"))
                .forEach(this::migrarProdutoLegado);
    }

    private void migrarProdutoLegado(String nomeAntigo, String nomeNovo) {
        List<Produto> antigos = produtoRepository.findAllByNomeIgnoreCase(nomeAntigo);
        if (antigos.isEmpty()) {
            return;
        }

        List<Produto> atuais = produtoRepository.findAllByNomeIgnoreCase(nomeNovo);
        if (atuais.isEmpty()) {
            Produto produto = manterUmRegistro(antigos);
            produto.setNome(nomeNovo);
            produtoRepository.save(produto);
            return;
        }

        manterUmRegistro(atuais);
        produtoRepository.deleteAll(antigos);
    }

    private Produto buscarProdutoExemplo(String nome) {
        List<Produto> encontrados = produtoRepository.findAllByNomeIgnoreCase(nome);
        return encontrados.isEmpty() ? new Produto() : manterUmRegistro(encontrados);
    }

    private Produto manterUmRegistro(List<Produto> encontrados) {
        List<Produto> ordenados = new ArrayList<>(encontrados);
        ordenados.sort(Comparator.comparing(Produto::getId, Comparator.nullsLast(Comparator.naturalOrder())));
        Produto principal = ordenados.get(0);
        if (ordenados.size() > 1) {
            produtoRepository.deleteAll(ordenados.subList(1, ordenados.size()));
        }
        return principal;
    }

    private List<ProdutoExemplo> produtosIniciais() {
        return List.of(
                p("Whey 100% Probiótica Hiper 900 g", "Proteínas",
                        "Whey 100% em pó, sabor baunilha, pote de 900 g.",
                        "A embalagem Hiper 100% Whey reúne uma opção prática para complementar a rotina alimentar. O pote de 900 g facilita o armazenamento e o preparo. Consulte o rótulo para conferir ingredientes, tabela nutricional, alergênicos e orientações de consumo.",
                        "119.90", 18, "/products/whey-hiper-probiotica.png"),
                p("Whey Protein Growth 80% Chocolate 1 kg", "Proteínas",
                        "Whey Protein em pó com 80% de proteína e sabor chocolate.",
                        "A versão de chocolate da Growth vem em embalagem de 1 kg e é indicada para quem procura uma alternativa proteica em pó com sabor marcante. A apresentação e as informações nutricionais variam conforme o lote; confira os dados completos no rótulo.",
                        "219.90", 9, "/products/whey-growth-chocolate.png"),
                p("Whey Nutrata W100 Concentrado 900 g", "Proteínas",
                        "Whey concentrado Nutrata W100, sabor baunilha, embalagem de 900 g.",
                        "A embalagem W100 destaca whey concentrado e traz 900 g de produto. A versão ilustrada tem sabor baunilha. Verifique no rótulo a porção indicada, os ingredientes e a presença de alergênicos antes do consumo.",
                        "189.90", 7, "/products/whey-nutrata-w100.png"),
                p("Whey Protein Soldiers Chocolate 1 kg", "Proteínas",
                        "Whey concentrado em pó, sabor chocolate, pacote de 1 kg.",
                        "A linha Soldiers apresenta uma embalagem de 1 kg com sabor chocolate e proposta de uso versátil em bebidas e receitas. Consulte o rótulo para obter as informações específicas da composição e do preparo.",
                        "229.90", 5, "/products/whey-soldiers-chocolate.png"),
                p("Whey Power One Morango 900 g", "Proteínas",
                        "Whey Protein em pó sabor morango, pote de 900 g.",
                        "A versão Power One de morango combina embalagem de 900 g com um sabor frutado para variar o cardápio. Confira a tabela nutricional, os ingredientes e as orientações do fabricante diretamente na embalagem.",
                        "149.90", 12, "/products/whey-power-one-morango.webp"),
                p("Whey Protein Isolado DUX 900 g", "Proteínas",
                        "Whey isolado DUX em pó, pote de 900 g.",
                        "A embalagem DUX Whey Protein Isolado apresenta 900 g e uma fórmula de proteína isolada. Confira no rótulo a tabela nutricional, ingredientes, alergênicos e orientações do fabricante.",
                        "189.90", 7, "/products/whey-isolado-dux.png"),
                p("Whey Protein Hidrolisado Manipularte 900 g", "Proteínas",
                        "Whey hidrolisado Manipularte em pote de 900 g.",
                        "A embalagem Manipularte identifica whey protein hidrolisado e apresenta 900 g. Consulte o rótulo para conferir sabor, ingredientes, porção e alergênicos.",
                        "229.90", 5, "/products/whey-hidrolisado.jpg"),
                p("Blend Forfoods Whey 3W Morango 900 g", "Proteínas",
                        "Blend de whey 3W Forfoods, sabor morango, pote de 900 g.",
                        "A apresentação Forfoods combina whey concentrado, isolado e hidrolisado em uma embalagem de 900 g com sabor morango. Consulte o rótulo para conferir composição, tabela nutricional e alergênicos.",
                        "149.90", 12, "/products/whey-blend-3w.jpg"),
                p("Whey 3W Integralmédica Chocolate 907 g", "Proteínas",
                        "Whey 3W Integralmédica, sabor chocolate, pote de 907 g.",
                        "A linha Super Whey 3W combina três tipos de whey e vem em uma embalagem de 907 g sabor chocolate. Leia o rótulo para consultar ingredientes, tabela nutricional e advertências.",
                        "169.90", 8, "/products/whey-3w-integral.png"),
                p("Creatina DUX Monohidratada 300 g", "Creatina",
                        "Creatina monohidratada DUX sem sabor, pote de 300 g.",
                        "A embalagem DUX apresenta creatina monohidratada sem sabor em um pote de 300 g. Consulte o rótulo para confirmar porção, composição e advertências do fabricante.",
                        "79.90", 24, "/products/creatina-dux.png"),
                p("Creatina Darkness 100% 300 g", "Creatina",
                        "Creatina Darkness 100% em pó, pote de 300 g.",
                        "A embalagem Darkness destaca creatina monohidratada em pó e apresenta 300 g. Confira no rótulo a composição, o lacre e as orientações de conservação.",
                        "119.90", 14, "/products/creatina-darkness.jpg"),
                p("Creatina Vitafor Pura 300 g", "Creatina",
                        "Creatina monohidratada Vitafor 100% pura, pote de 300 g.",
                        "A versão Vitafor apresenta creatina monohidratada em pó em embalagem de 300 g. Consulte o rótulo para conhecer os ingredientes, a tabela nutricional e as orientações do fabricante.",
                        "139.90", 6, "/products/creatina-vitafor.jpg"),
                p("Pré-treino Haze Hardcore 300 g", "Pré-treino",
                        "Pré-treino Haze Hardcore em pó, sabor laranja, pote de 300 g.",
                        "O Haze Hardcore vem em pote de 300 g e sabor laranja. Confira no rótulo os ingredientes e a quantidade de cafeína ou outros estimulantes antes de consumir.",
                        "89.90", 11, "/products/pre-treino-haze.webp"),
                p("Pré-treino DUX Pink Limonade 300 g", "Pré-treino",
                        "Pré-treino DUX em pó, sabor Pink Limonade, embalagem de 300 g.",
                        "O DUX Pre Workout é apresentado em pote de 300 g e sabor Pink Limonade. Consulte o rótulo para conferir os ingredientes, os estimulantes presentes e as advertências.",
                        "94.90", 8, "/products/pre-treino-dux.png"),
                p("Pré-treino Hórus Max Titanium 150 g", "Pré-treino",
                        "Pré-treino Hórus em pó, embalagem de 150 g.",
                        "O Hórus da Max Titanium é apresentado em pote de 150 g. Confira no rótulo os ingredientes, a porção e as advertências antes de utilizar.",
                        "69.90", 10, "/products/pre-treino-horus.jpg"),
                p("Termogênico Oxy 3 Fire 60 cápsulas", "Termogênico",
                        "Oxy 3 Fire em cápsulas, embalagem com 60 unidades.",
                        "O Oxy 3 Fire vem em embalagem com 60 cápsulas. Consulte o rótulo para conhecer a composição, verificar a presença de cafeína e observar as advertências do fabricante.",
                        "74.90", 13, "/products/termogenico-oxy3.png"),
                p("Termogênico Slin Nutraway 60 cápsulas", "Termogênico",
                        "Slin Nutraway em cápsulas, embalagem com 60 unidades.",
                        "O Slin Nutraway é apresentado em um frasco com 60 cápsulas. Verifique os ingredientes e as recomendações na embalagem antes de incluir o produto na rotina.",
                        "39.90", 16, "/products/termogenico-slin.jpg"),
                p("Beta-alanina 200 g", "Desempenho",
                        "Beta-alanina em pó, pote de 200 g.",
                        "Beta-alanina em pó em uma embalagem de 200 g. A ficha apresenta o item como exemplo de catálogo; composição, porção e advertências devem ser verificadas no rótulo do fabricante.",
                        "54.90", 10, "/products/beta-alanina-3vs.jpg"),
                p("BCAA Integralmedica Maracujá 200 g", "Desempenho",
                        "BCAA em pó Integralmedica, sabor maracujá, pote de 200 g.",
                        "A embalagem Integralmedica BCAA 4:1:1 apresenta 200 g e sabor maracujá. Consulte o rótulo para verificar a composição, a tabela nutricional e as orientações do fabricante.",
                        "64.90", 9, "/products/bcaa-integral.jpg"),
                p("Glutamina 300 g", "Recuperação",
                        "Glutamina em pó, pote de 300 g.",
                        "Glutamina em pó em embalagem de 300 g. O produto é apresentado como exemplo de loja; consulte o rótulo para composição, armazenamento e orientações de uso.",
                        "59.90", 12, "/products/glutamina-ostrovit.png"),
                p("Multivitamínico Wedy 60 cápsulas", "Bem-estar",
                        "Multivitamínico Wedy em cápsulas, frasco com 60 unidades.",
                        "A embalagem Wedy Nutrition reúne 60 cápsulas de um suplemento multivitamínico. Confira a lista de vitaminas e minerais e as advertências no rótulo.",
                        "49.90", 15, "/products/multivitaminico-wedy.jpg"),
                p("Pasta de amendoim Power One 1 kg", "Alimentação",
                        "Pasta de amendoim integral Power One, pote de aproximadamente 1 kg.",
                        "A versão tradicional Power One vem em pote de aproximadamente 1 kg. Consulte a embalagem para conferir a lista de ingredientes e os alergênicos; contém amendoim.",
                        "34.90", 17, "/products/pasta-amendoim-power-one.jpg"),
                p("Coqueteleira Integralmédica 600 ml", "Acessórios",
                        "Coqueteleira Integralmédica de 600 ml, com tampa de encaixe.",
                        "A coqueteleira preta Integralmédica tem capacidade de 600 ml e acompanha misturador. Lave antes do primeiro uso e siga as orientações de limpeza da embalagem.",
                        "24.90", 20, "/products/coqueteleira-integral.jpg"),
                p("Kit de faixas elásticas extensor 5 peças", "Acessórios",
                        "Kit de extensores com faixas de diferentes resistências e acessórios.",
                        "O kit de treino reúne faixas de resistências variadas, pegadores e acessórios para diferentes exercícios. Confira todos os componentes e inspecione o material antes de cada uso.",
                        "39.90", 8, "/products/faixas-elasticas-kit.webp"));
    }

    private ProdutoExemplo p(String nome, String categoria, String descricao, String descricaoDetalhada,
            String preco, int estoque, String midiaUrl) {
        return new ProdutoExemplo(nome, categoria, descricao, descricaoDetalhada, preco, estoque, midiaUrl);
    }

    private record ProdutoExemplo(String nome, String categoria, String descricao, String descricaoDetalhada,
            String preco, int estoque, String midiaUrl) {
    }
}

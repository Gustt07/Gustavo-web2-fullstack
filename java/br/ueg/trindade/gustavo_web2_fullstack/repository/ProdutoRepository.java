package br.ueg.trindade.gustavo_web2_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import br.ueg.trindade.gustavo_web2_fullstack.model.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findAllByNomeIgnoreCase(String nome);
}

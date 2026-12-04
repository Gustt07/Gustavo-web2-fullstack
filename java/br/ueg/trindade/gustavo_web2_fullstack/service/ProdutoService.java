package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.gustavo_web2_fullstack.model.Produto;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ProdutoRepository;
@Service
@Transactional(readOnly = true)
public class ProdutoService {

    private final ProdutoRepository produtoRepository;

    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public List<Produto> listarTodos() {
        return produtoRepository.findAll();
    }

    public Produto buscarPorId(Long id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new jakarta.persistence.EntityNotFoundException("Produto não encontrado"));
    }
}

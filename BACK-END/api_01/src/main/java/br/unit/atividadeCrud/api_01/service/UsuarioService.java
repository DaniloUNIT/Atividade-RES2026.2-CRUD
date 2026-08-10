package br.unit.atividadeCrud.api_01.service;

import br.unit.atividadeCrud.api_01.dto.UsuarioRequestDTO;
import br.unit.atividadeCrud.api_01.dto.UsuarioResponseDTO;
import br.unit.atividadeCrud.api_01.exception.BusinessException;
import br.unit.atividadeCrud.api_01.exception.ResourceNotFoundException;
import br.unit.atividadeCrud.api_01.model.Usuario;
import br.unit.atividadeCrud.api_01.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public UsuarioResponseDTO criar(UsuarioRequestDTO requestDTO) {
        if (usuarioRepository.existsByEmail(requestDTO.email())) {
            throw new BusinessException("Já existe um usuário cadastrado com o e-mail fornecido.");
        }

        if (usuarioRepository.existsByCpf(requestDTO.cpf())) {
            throw new BusinessException("Já existe um usuário cadastrado com o CPF fornecido.");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(requestDTO.nome());
        usuario.setEmail(requestDTO.email());
        usuario.setCpf(requestDTO.cpf());
        usuario.setTelefone(requestDTO.telefone());
        usuario.setDataNascimento(requestDTO.dataNascimento());

        Usuario usuarioSalvo = usuarioRepository.save(usuario);

        return new UsuarioResponseDTO(usuarioSalvo);
    }

    public List<UsuarioResponseDTO> buscarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioResponseDTO::new)
                .toList();
    }

    public UsuarioResponseDTO buscarPorId(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado com o ID: " + id));

        return new UsuarioResponseDTO(usuario);
    }

    public UsuarioResponseDTO atualizar(Long id, UsuarioRequestDTO requestDTO) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado com o ID: " + id));

        if (usuarioRepository.existsByEmailAndIdNot(requestDTO.email(), id)) {
            throw new BusinessException("O e-mail informado já está em uso por outro usuário.");
        }

        if (usuarioRepository.existsByCpfAndIdNot(requestDTO.cpf(), id)) {
            throw new BusinessException("O CPF informado já está em uso por outro usuário.");
        }

        usuario.setNome(requestDTO.nome());
        usuario.setEmail(requestDTO.email());
        usuario.setCpf(requestDTO.cpf());
        usuario.setTelefone(requestDTO.telefone());
        usuario.setDataNascimento(requestDTO.dataNascimento());

        Usuario usuarioAtualizado = usuarioRepository.save(usuario);

        return new UsuarioResponseDTO(usuarioAtualizado);
    }

    public void deletar(Long id) {
        if (!usuarioRepository.existsById(id)) {
            throw new ResourceNotFoundException("Não foi possível excluir. Usuário não encontrado com o ID: " + id);
        }
        usuarioRepository.deleteById(id);
    }
}
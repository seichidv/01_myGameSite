package com.gamingatelier.backend.service;

import com.gamingatelier.backend.dto.PostRequestDTO;
import com.gamingatelier.backend.dto.PostResponseDTO;
import com.gamingatelier.backend.exception.ConflictException;
import com.gamingatelier.backend.exception.ResourceNotFoundException;
import com.gamingatelier.backend.mapper.PostMapper;
import com.gamingatelier.backend.model.Post;
import com.gamingatelier.backend.repository.PostRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class PostService {

    private final PostRepository postRepository;
    private final PostMapper postMapper;

    public PostService(PostRepository postRepository, PostMapper postMapper) {
        this.postRepository = postRepository;
        this.postMapper = postMapper;
    }

    @Transactional(readOnly = true)
    public List<PostResponseDTO> findAll() {
        return postRepository.findAll()
                .stream()
                .map(postMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public PostResponseDTO findBySlug(String slug) {
        Post post = postRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Post nao encontrado: slug=" + slug));
        return postMapper.toResponseDTO(post);
    }

    public PostResponseDTO create(PostRequestDTO dto) {
        if (postRepository.existsBySlug(dto.slug())) {
            throw new ConflictException(
                    "Ja existe um post com o slug: " + dto.slug());
        }

        Post post = postMapper.toEntity(dto);
        post.setCreatedAt(LocalDateTime.now());

        Post saved = postRepository.save(post);
        return postMapper.toResponseDTO(saved);
    }

    public PostResponseDTO update(Long id, PostRequestDTO dto) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Post nao encontrado: id=" + id));

        if (!post.getSlug().equals(dto.slug()) && postRepository.existsBySlug(dto.slug())) {
            throw new ConflictException(
                    "Ja existe um post com o slug: " + dto.slug());
        }

        postMapper.updateEntity(dto, post);
        return postMapper.toResponseDTO(post);
    }

    public void delete(Long id) {
        if (!postRepository.existsById(id)) {
            throw new ResourceNotFoundException("Post nao encontrado: id=" + id);
        }
        postRepository.deleteById(id);
    }
}

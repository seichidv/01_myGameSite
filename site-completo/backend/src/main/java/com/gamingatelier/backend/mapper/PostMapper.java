package com.gamingatelier.backend.mapper;

import com.gamingatelier.backend.dto.PostRequestDTO;
import com.gamingatelier.backend.dto.PostResponseDTO;
import com.gamingatelier.backend.model.Post;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class PostMapper {

    private static final String PARAGRAPH_SEPARATOR = "\n\n";

    public PostResponseDTO toResponseDTO(Post post) {
        return new PostResponseDTO(
                post.getId(),
                post.getSlug(),
                post.getTitle(),
                post.getDate(),
                post.getExcerpt(),
                contentToParagraphs(post.getContent()),
                post.getIcon(),
                post.getTone(),
                post.getImageLabel(),
                post.getCreatedAt()
        );
    }

    public Post toEntity(PostRequestDTO dto) {
        Post post = new Post();
        applyDTO(dto, post);
        return post;
    }

    public void updateEntity(PostRequestDTO dto, Post existingPost) {
        applyDTO(dto, existingPost);
    }

    private void applyDTO(PostRequestDTO dto, Post post) {
        post.setSlug(dto.slug());
        post.setTitle(dto.title());
        post.setDate(dto.date());
        post.setExcerpt(dto.excerpt());
        post.setContent(paragraphsToContent(dto.paragraphs()));
        post.setIcon(dto.icon());
        post.setTone(dto.tone());
        post.setImageLabel(dto.imageLabel());
    }

    private List<String> contentToParagraphs(String content) {
        if (content == null || content.isBlank()) return List.of();
        return Arrays.stream(content.split(PARAGRAPH_SEPARATOR))
                .map(String::trim)
                .filter(p -> !p.isBlank())
                .collect(Collectors.toList());
    }

    private String paragraphsToContent(List<String> paragraphs) {
        if (paragraphs == null || paragraphs.isEmpty()) return "";
        return paragraphs.stream()
                .map(String::trim)
                .collect(Collectors.joining(PARAGRAPH_SEPARATOR));
    }
}

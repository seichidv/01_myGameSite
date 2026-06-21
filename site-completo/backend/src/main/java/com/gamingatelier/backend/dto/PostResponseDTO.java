package com.gamingatelier.backend.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record PostResponseDTO(
        Long id,
        String slug,
        String title,
        LocalDate date,
        String excerpt,
        List<String> paragraphs,
        String icon,
        String tone,
        String imageLabel,
        LocalDateTime createdAt
) {
}

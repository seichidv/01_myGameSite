package com.gamingatelier.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;

public record PostRequestDTO(
        @NotBlank(message = "slug e obrigatorio") String slug,
        @NotBlank(message = "title e obrigatorio") String title,
        @NotNull(message = "date e obrigatorio") LocalDate date,
        String excerpt,
        @NotEmpty(message = "paragraphs precisa ter pelo menos um paragrafo") List<String> paragraphs,
        String icon,
        String tone,
        String imageLabel
) {
}

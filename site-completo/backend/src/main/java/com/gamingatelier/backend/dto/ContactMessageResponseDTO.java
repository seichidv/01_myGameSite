package com.gamingatelier.backend.dto;

import java.time.LocalDateTime;

public record ContactMessageResponseDTO(
        Long id,
        String firstName,
        String lastName,
        String email,
        String message,
        LocalDateTime createdAt
) {
}

package com.gamingatelier.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ContactMessageRequestDTO(
        @NotBlank(message = "firstName e obrigatorio") String firstName,
        @NotBlank(message = "lastName e obrigatorio") String lastName,
        @NotBlank(message = "email e obrigatorio")
        @Email(message = "email invalido") String email,
        @NotBlank(message = "message e obrigatorio") String message
) {
}

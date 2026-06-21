package com.gamingatelier.backend.controller;

import com.gamingatelier.backend.dto.LoginRequestDTO;
import com.gamingatelier.backend.dto.LoginResponseDTO;
import com.gamingatelier.backend.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtService jwtService;

    private static final String ADMIN_USERNAME = "admin";
    private static final String ADMIN_PASSWORD = "admin123";

    public AuthController(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO dto) {
        if (!ADMIN_USERNAME.equals(dto.getUsername()) || 
            !ADMIN_PASSWORD.equals(dto.getPassword())) {
            return ResponseEntity.status(401).build();
        }

        String token = jwtService.generateToken(dto.getUsername());
        
        return ResponseEntity.ok(new LoginResponseDTO(token, dto.getUsername()));
    }
}

package com.gamingatelier.backend.controller;

import com.gamingatelier.backend.dto.ContactMessageRequestDTO;
import com.gamingatelier.backend.dto.ContactMessageResponseDTO;
import com.gamingatelier.backend.service.ContactMessageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/contact-messages")
public class ContactMessageController {

    private final ContactMessageService contactMessageService;

    public ContactMessageController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    @PostMapping
    public ResponseEntity<ContactMessageResponseDTO> create(
            @Valid @RequestBody ContactMessageRequestDTO dto) {
        ContactMessageResponseDTO created = contactMessageService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<ContactMessageResponseDTO>> findAll() {
        return ResponseEntity.ok(contactMessageService.findAll());
    }
}

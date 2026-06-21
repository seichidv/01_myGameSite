package com.gamingatelier.backend.service;

import com.gamingatelier.backend.dto.ContactMessageRequestDTO;
import com.gamingatelier.backend.dto.ContactMessageResponseDTO;
import com.gamingatelier.backend.mapper.ContactMessageMapper;
import com.gamingatelier.backend.model.ContactMessage;
import com.gamingatelier.backend.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;
    private final ContactMessageMapper contactMessageMapper;

    public ContactMessageService(ContactMessageRepository contactMessageRepository,
                                  ContactMessageMapper contactMessageMapper) {
        this.contactMessageRepository = contactMessageRepository;
        this.contactMessageMapper = contactMessageMapper;
    }

    public ContactMessageResponseDTO create(ContactMessageRequestDTO dto) {
        ContactMessage msg = contactMessageMapper.toEntity(dto);
        msg.setCreatedAt(LocalDateTime.now());
        ContactMessage saved = contactMessageRepository.save(msg);
        return contactMessageMapper.toResponseDTO(saved);
    }

    @Transactional(readOnly = true)
    public List<ContactMessageResponseDTO> findAll() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(contactMessageMapper::toResponseDTO)
                .collect(Collectors.toList());
    }
}

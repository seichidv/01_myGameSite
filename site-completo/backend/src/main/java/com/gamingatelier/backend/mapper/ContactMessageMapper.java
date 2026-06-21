package com.gamingatelier.backend.mapper;

import com.gamingatelier.backend.dto.ContactMessageRequestDTO;
import com.gamingatelier.backend.dto.ContactMessageResponseDTO;
import com.gamingatelier.backend.model.ContactMessage;
import org.springframework.stereotype.Component;

@Component
public class ContactMessageMapper {

    public ContactMessageResponseDTO toResponseDTO(ContactMessage msg) {
        return new ContactMessageResponseDTO(
                msg.getId(),
                msg.getFirstName(),
                msg.getLastName(),
                msg.getEmail(),
                msg.getMessage(),
                msg.getCreatedAt()
        );
    }

    public ContactMessage toEntity(ContactMessageRequestDTO dto) {
        ContactMessage msg = new ContactMessage();
        msg.setFirstName(dto.firstName());
        msg.setLastName(dto.lastName());
        msg.setEmail(dto.email());
        msg.setMessage(dto.message());
        return msg;
    }
}

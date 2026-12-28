package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.ContactMessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContactMessageRepository extends JpaRepository<ContactMessageEntity, String> {
    List<ContactMessageEntity> findAllByOrderByCreatedAtDesc();
}

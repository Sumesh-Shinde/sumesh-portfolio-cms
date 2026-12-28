package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.LanguageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LanguageRepository extends JpaRepository<LanguageEntity, String> {
    List<LanguageEntity> findAllByOrderBySortOrderAsc();
}

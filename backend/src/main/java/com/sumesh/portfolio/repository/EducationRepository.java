package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.EducationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EducationRepository extends JpaRepository<EducationEntity, String> {
    List<EducationEntity> findAllByOrderBySortOrderAsc();
    List<EducationEntity> findAllByIsPublishedTrueOrderBySortOrderAsc();
}

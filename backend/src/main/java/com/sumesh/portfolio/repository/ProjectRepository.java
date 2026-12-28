package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.ProjectEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<ProjectEntity, String> {
    List<ProjectEntity> findAllByOrderBySortOrderAsc();
    List<ProjectEntity> findAllByIsPublishedTrueOrderBySortOrderAsc();
}

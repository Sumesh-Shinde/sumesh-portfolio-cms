package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.CourseEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<CourseEntity, String> {
    List<CourseEntity> findAllByOrderBySortOrderAsc();
}

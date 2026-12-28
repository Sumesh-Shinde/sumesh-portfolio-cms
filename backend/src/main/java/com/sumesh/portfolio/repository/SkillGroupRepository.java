package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.SkillGroupEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SkillGroupRepository extends JpaRepository<SkillGroupEntity, String> {
    List<SkillGroupEntity> findAllByOrderBySortOrderAsc();
}

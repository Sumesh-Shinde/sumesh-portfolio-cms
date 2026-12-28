package com.sumesh.portfolio.repository;

import com.sumesh.portfolio.entity.SiteSettingsEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SiteSettingsRepository extends JpaRepository<SiteSettingsEntity, Long> {}

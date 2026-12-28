package com.sumesh.portfolio.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "site_settings")
public class SiteSettingsEntity {

    @Id
    private Long id = 1L;

    @Column(name = "default_theme", nullable = false, length = 20)
    private String defaultTheme = "dark";

    @Column(name = "section_visibility_json", columnDefinition = "TEXT", nullable = false)
    private String sectionVisibilityJson = "{\"work\":true,\"about\":true,\"experience\":true,\"contact\":true}";

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public SiteSettingsEntity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDefaultTheme() { return defaultTheme; }
    public void setDefaultTheme(String defaultTheme) { this.defaultTheme = defaultTheme; }
    public String getSectionVisibilityJson() { return sectionVisibilityJson; }
    public void setSectionVisibilityJson(String sectionVisibilityJson) { this.sectionVisibilityJson = sectionVisibilityJson; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}

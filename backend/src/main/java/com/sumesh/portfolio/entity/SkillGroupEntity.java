package com.sumesh.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "skill_groups")
public class SkillGroupEntity {

    @Id
    @Column(length = 120)
    private String id;

    @Column(nullable = false, length = 120)
    private String label;

    @Column(length = 220)
    private String description;

    @Column(name = "skills_json", columnDefinition = "TEXT")
    private String skillsJson;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder = 0;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSkillsJson() { return skillsJson; }
    public void setSkillsJson(String skillsJson) { this.skillsJson = skillsJson; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
}

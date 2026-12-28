package com.sumesh.portfolio.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "experiences")
public class ExperienceEntity {

    @Id
    @Column(length = 120)
    private String id;

    @Column(nullable = false, length = 180)
    private String role;

    @Column(length = 180)
    private String department;

    @Column(nullable = false, length = 240)
    private String organization;

    @Column(nullable = false, length = 160)
    private String location;

    @Column(nullable = false, length = 80)
    private String period;

    @Column(nullable = false, length = 40)
    private String type; // Academic | Engineering

    @Column(name = "bullets_json", columnDefinition = "TEXT")
    private String bulletsJson;

    @Column(name = "is_published", nullable = false)
    private boolean isPublished = true;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder = 0;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getOrganization() { return organization; }
    public void setOrganization(String organization) { this.organization = organization; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getBulletsJson() { return bulletsJson; }
    public void setBulletsJson(String bulletsJson) { this.bulletsJson = bulletsJson; }
    public boolean isPublished() { return isPublished; }
    public void setPublished(boolean published) { isPublished = published; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}

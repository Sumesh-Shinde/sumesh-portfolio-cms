package com.sumesh.portfolio.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "portfolio_profile")
public class PortfolioProfile {

    @Id
    private Long id = 1L;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String payloadJson;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public PortfolioProfile() {}

    public PortfolioProfile(Long id, String payloadJson) {
        this.id = id;
        this.payloadJson = payloadJson;
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getPayloadJson() { return payloadJson; }
    public void setPayloadJson(String payloadJson) { this.payloadJson = payloadJson; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}

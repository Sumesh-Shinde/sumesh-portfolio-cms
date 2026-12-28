package com.sumesh.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "educations")
public class EducationEntity {

    @Id
    @Column(length = 120)
    private String id;

    @Column(nullable = false, length = 260)
    private String degree;

    @Column(nullable = false, length = 220)
    private String institution;

    @Column(nullable = false, length = 80)
    private String period;

    @Column(length = 80)
    private String detail;

    @Column(columnDefinition = "TEXT")
    private String note;

    @Column(name = "is_published", nullable = false)
    private boolean isPublished = true;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder = 0;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }
    public String getInstitution() { return institution; }
    public void setInstitution(String institution) { this.institution = institution; }
    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }
    public String getDetail() { return detail; }
    public void setDetail(String detail) { this.detail = detail; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public boolean isPublished() { return isPublished; }
    public void setPublished(boolean published) { isPublished = published; }
    public int getSortOrder() { return sortOrder; }
    public void setSortOrder(int sortOrder) { this.sortOrder = sortOrder; }
}

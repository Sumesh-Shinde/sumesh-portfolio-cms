package com.sumesh.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "tag_lists")
public class TagListEntity {

    @Id
    @Column(name = "list_key", length = 80)
    private String listKey; // coreConcepts | teachingSubjects | certifications

    @Column(name = "items_json", columnDefinition = "TEXT", nullable = false)
    private String itemsJson;

    public TagListEntity() {}

    public TagListEntity(String listKey, String itemsJson) {
        this.listKey = listKey;
        this.itemsJson = itemsJson;
    }

    public String getListKey() { return listKey; }
    public void setListKey(String listKey) { this.listKey = listKey; }
    public String getItemsJson() { return itemsJson; }
    public void setItemsJson(String itemsJson) { this.itemsJson = itemsJson; }
}

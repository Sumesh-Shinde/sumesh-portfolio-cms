package com.sumesh.portfolio.controller;

import com.sumesh.portfolio.service.CloudinaryService;
import com.sumesh.portfolio.service.PortfolioService;
import com.sumesh.portfolio.service.PublishService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminPortfolioController {

    private final PortfolioService portfolioService;
    private final PublishService publishService;
    private final CloudinaryService cloudinaryService;

    public AdminPortfolioController(
            PortfolioService portfolioService,
            PublishService publishService,
            CloudinaryService cloudinaryService
    ) {
        this.portfolioService = portfolioService;
        this.publishService = publishService;
        this.cloudinaryService = cloudinaryService;
    }

    @GetMapping("/portfolio")
    public Map<String, Object> getAdminPortfolio() {
        return portfolioService.buildSnapshot(false);
    }

    @GetMapping("/export")
    public Map<String, Object> exportSnapshot() {
        return portfolioService.buildSnapshot(true);
    }

    @PostMapping("/publish")
    public Map<String, Object> publish() {
        return publishService.publish();
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, Object> upload(
            @RequestPart("file") MultipartFile file,
            @RequestParam(value = "folder", defaultValue = "projects") String folder
    ) {
        return cloudinaryService.upload(file, folder);
    }

    @PutMapping("/profile")
    public Map<String, Object> updateProfile(@RequestBody Map<String, Object> profile) {
        return portfolioService.saveProfile(profile);
    }

    @PutMapping("/settings")
    public Map<String, Object> updateSettings(@RequestBody Map<String, Object> settings) {
        return portfolioService.saveSettings(settings);
    }

    @PutMapping("/projects")
    public List<Map<String, Object>> replaceProjects(@RequestBody List<Map<String, Object>> projects) {
        return portfolioService.replaceProjects(projects);
    }

    @PostMapping("/projects")
    public Map<String, Object> createProject(@RequestBody Map<String, Object> project) {
        return portfolioService.upsertProject(project);
    }

    @PutMapping("/projects/{id}")
    public Map<String, Object> updateProject(
            @PathVariable String id,
            @RequestBody Map<String, Object> project
    ) {
        project.put("id", id);
        return portfolioService.upsertProject(project);
    }

    @DeleteMapping("/projects/{id}")
    public void deleteProject(@PathVariable String id) {
        portfolioService.deleteProject(id);
    }

    @PutMapping("/experiences")
    public List<Map<String, Object>> replaceExperiences(@RequestBody List<Map<String, Object>> experiences) {
        return portfolioService.replaceExperiences(experiences);
    }

    @DeleteMapping("/experiences/{id}")
    public void deleteExperience(@PathVariable String id) {
        portfolioService.deleteExperience(id);
    }

    @PutMapping("/educations")
    public List<Map<String, Object>> replaceEducations(@RequestBody List<Map<String, Object>> educations) {
        return portfolioService.replaceEducations(educations);
    }

    @PutMapping("/skill-groups")
    public List<Map<String, Object>> replaceSkillGroups(@RequestBody List<Map<String, Object>> groups) {
        return portfolioService.replaceSkillGroups(groups);
    }

    @PutMapping("/courses")
    public List<Map<String, Object>> replaceCourses(@RequestBody List<Map<String, Object>> courses) {
        return portfolioService.replaceCourses(courses);
    }

    @PutMapping("/languages")
    public List<Map<String, Object>> replaceLanguages(@RequestBody List<Map<String, Object>> languages) {
        return portfolioService.replaceLanguages(languages);
    }

    @PutMapping("/lists/{key}")
    public List<String> saveTagList(@PathVariable String key, @RequestBody List<String> items) {
        return portfolioService.saveTagList(key, items);
    }

    @GetMapping("/messages")
    public List<Map<String, Object>> getMessages() {
        return portfolioService.getMessages();
    }

    @PatchMapping("/messages/{id}")
    public Map<String, Object> markMessageRead(
            @PathVariable String id,
            @RequestBody Map<String, Boolean> body
    ) {
        boolean isRead = Boolean.TRUE.equals(body.get("isRead"));
        return portfolioService.setMessageRead(id, isRead);
    }

    @DeleteMapping("/messages/{id}")
    public void deleteMessage(@PathVariable String id) {
        portfolioService.deleteMessage(id);
    }
}

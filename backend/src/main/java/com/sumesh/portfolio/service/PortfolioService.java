package com.sumesh.portfolio.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sumesh.portfolio.entity.*;
import com.sumesh.portfolio.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
public class PortfolioService {

    private final ObjectMapper mapper;
    private final PortfolioProfileRepository profileRepo;
    private final ProjectRepository projectRepo;
    private final ExperienceRepository experienceRepo;
    private final EducationRepository educationRepo;
    private final SkillGroupRepository skillGroupRepo;
    private final CourseRepository courseRepo;
    private final LanguageRepository languageRepo;
    private final TagListRepository tagListRepo;
    private final SiteSettingsRepository settingsRepo;
    private final ContactMessageRepository messageRepo;

    public PortfolioService(
            ObjectMapper mapper,
            PortfolioProfileRepository profileRepo,
            ProjectRepository projectRepo,
            ExperienceRepository experienceRepo,
            EducationRepository educationRepo,
            SkillGroupRepository skillGroupRepo,
            CourseRepository courseRepo,
            LanguageRepository languageRepo,
            TagListRepository tagListRepo,
            SiteSettingsRepository settingsRepo,
            ContactMessageRepository messageRepo
    ) {
        this.mapper = mapper;
        this.profileRepo = profileRepo;
        this.projectRepo = projectRepo;
        this.experienceRepo = experienceRepo;
        this.educationRepo = educationRepo;
        this.skillGroupRepo = skillGroupRepo;
        this.courseRepo = courseRepo;
        this.languageRepo = languageRepo;
        this.tagListRepo = tagListRepo;
        this.settingsRepo = settingsRepo;
        this.messageRepo = messageRepo;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> buildSnapshot(boolean publishedOnly) {
        Map<String, Object> snapshot = new LinkedHashMap<>();

        snapshot.put("profile", getProfile());

        List<ProjectEntity> projects = publishedOnly
                ? projectRepo.findAllByIsPublishedTrueOrderBySortOrderAsc()
                : projectRepo.findAllByOrderBySortOrderAsc();
        snapshot.put("projects", projects.stream().map(this::toProjectMap).toList());

        List<ExperienceEntity> experiences = publishedOnly
                ? experienceRepo.findAllByIsPublishedTrueOrderBySortOrderAsc()
                : experienceRepo.findAllByOrderBySortOrderAsc();
        snapshot.put("experiences", experiences.stream().map(this::toExperienceMap).toList());

        List<EducationEntity> educations = publishedOnly
                ? educationRepo.findAllByIsPublishedTrueOrderBySortOrderAsc()
                : educationRepo.findAllByOrderBySortOrderAsc();
        snapshot.put("educations", educations.stream().map(this::toEducationMap).toList());

        snapshot.put("skillGroups", skillGroupRepo.findAllByOrderBySortOrderAsc().stream()
                .map(this::toSkillGroupMap).toList());
        snapshot.put("coreConcepts", getTagList("coreConcepts"));
        snapshot.put("coursesTaught", courseRepo.findAllByOrderBySortOrderAsc().stream()
                .map(this::toCourseMap).toList());
        snapshot.put("teachingSubjects", getTagList("teachingSubjects"));
        snapshot.put("certifications", getTagList("certifications"));
        snapshot.put("languages", languageRepo.findAllByOrderBySortOrderAsc().stream()
                .map(this::toLanguageMap).toList());
        snapshot.put("siteSettings", getSettings());

        return snapshot;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getProfile() {
        return profileRepo.findById(1L)
                .map(p -> readMap(p.getPayloadJson()))
                .orElseGet(LinkedHashMap::new);
    }

    @Transactional
    public Map<String, Object> saveProfile(Map<String, Object> profile) {
        PortfolioProfile entity = profileRepo.findById(1L)
                .orElseGet(() -> new PortfolioProfile(1L, "{}"));
        entity.setPayloadJson(writeJson(profile));
        entity.setUpdatedAt(Instant.now());
        profileRepo.save(entity);
        return profile;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getSettings() {
        SiteSettingsEntity entity = settingsRepo.findById(1L)
                .orElseGet(SiteSettingsEntity::new);
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("defaultTheme", entity.getDefaultTheme());
        map.put("sectionVisibility", readMap(entity.getSectionVisibilityJson()));
        map.put("updatedAt", entity.getUpdatedAt().toString());
        return map;
    }

    @Transactional
    public Map<String, Object> saveSettings(Map<String, Object> settings) {
        SiteSettingsEntity entity = settingsRepo.findById(1L)
                .orElseGet(SiteSettingsEntity::new);
        entity.setId(1L);
        Object theme = settings.get("defaultTheme");
        if (theme != null) entity.setDefaultTheme(String.valueOf(theme));
        Object vis = settings.get("sectionVisibility");
        if (vis != null) entity.setSectionVisibilityJson(writeJson(vis));
        entity.setUpdatedAt(Instant.now());
        settingsRepo.save(entity);
        return getSettings();
    }

    @Transactional
    public List<Map<String, Object>> replaceProjects(List<Map<String, Object>> items) {
        projectRepo.deleteAllInBatch();
        List<ProjectEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            Map<String, Object> m = items.get(i);
            ProjectEntity e = fromProjectMap(m, i);
            entities.add(e);
        }
        return projectRepo.saveAll(entities).stream().map(this::toProjectMap).toList();
    }

    @Transactional
    public Map<String, Object> upsertProject(Map<String, Object> m) {
        int order = toInt(m.get("sortOrder"), (int) projectRepo.count());
        ProjectEntity saved = projectRepo.save(fromProjectMap(m, order));
        return toProjectMap(saved);
    }

    @Transactional
    public void deleteProject(String id) {
        projectRepo.deleteById(id);
    }

    @Transactional
    public List<Map<String, Object>> replaceExperiences(List<Map<String, Object>> items) {
        experienceRepo.deleteAllInBatch();
        List<ExperienceEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            entities.add(fromExperienceMap(items.get(i), i));
        }
        return experienceRepo.saveAll(entities).stream().map(this::toExperienceMap).toList();
    }

    @Transactional
    public void deleteExperience(String id) {
        experienceRepo.deleteById(id);
    }

    @Transactional
    public List<Map<String, Object>> replaceEducations(List<Map<String, Object>> items) {
        educationRepo.deleteAllInBatch();
        List<EducationEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            Map<String, Object> m = items.get(i);
            EducationEntity e = new EducationEntity();
            e.setId(ensureId(m.get("id"), "edu"));
            e.setDegree(str(m.get("degree")));
            e.setInstitution(str(m.get("institution")));
            e.setPeriod(str(m.get("period")));
            e.setDetail(str(m.get("detail")));
            e.setNote(str(m.get("note")));
            e.setPublished(bool(m.get("isPublished"), true));
            e.setSortOrder(i);
            entities.add(e);
        }
        return educationRepo.saveAll(entities).stream().map(this::toEducationMap).toList();
    }

    @Transactional
    public List<Map<String, Object>> replaceSkillGroups(List<Map<String, Object>> items) {
        skillGroupRepo.deleteAllInBatch();
        List<SkillGroupEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            Map<String, Object> m = items.get(i);
            SkillGroupEntity e = new SkillGroupEntity();
            e.setId(ensureId(m.get("id"), "skills"));
            e.setLabel(str(m.get("label")));
            e.setDescription(str(m.get("description")));
            e.setSkillsJson(writeJson(toStringList(m.get("skills"))));
            e.setSortOrder(i);
            entities.add(e);
        }
        return skillGroupRepo.saveAll(entities).stream().map(this::toSkillGroupMap).toList();
    }

    @Transactional
    public List<Map<String, Object>> replaceCourses(List<Map<String, Object>> items) {
        courseRepo.deleteAllInBatch();
        List<CourseEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            Map<String, Object> m = items.get(i);
            CourseEntity e = new CourseEntity();
            e.setId(ensureId(m.get("id"), "course"));
            e.setCode(str(m.get("code")));
            e.setTitle(str(m.get("title")));
            e.setSummary(str(m.get("summary")));
            e.setSortOrder(i);
            entities.add(e);
        }
        return courseRepo.saveAll(entities).stream().map(this::toCourseMap).toList();
    }

    @Transactional
    public List<Map<String, Object>> replaceLanguages(List<Map<String, Object>> items) {
        languageRepo.deleteAllInBatch();
        List<LanguageEntity> entities = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            Map<String, Object> m = items.get(i);
            LanguageEntity e = new LanguageEntity();
            e.setId(ensureId(m.get("id"), "lang"));
            e.setName(str(m.get("name")));
            e.setLevel(str(m.get("level")));
            e.setSortOrder(i);
            entities.add(e);
        }
        return languageRepo.saveAll(entities).stream().map(this::toLanguageMap).toList();
    }

    @Transactional(readOnly = true)
    public List<String> getTagList(String key) {
        return tagListRepo.findById(key)
                .map(t -> readStringList(t.getItemsJson()))
                .orElseGet(ArrayList::new);
    }

    @Transactional
    public List<String> saveTagList(String key, List<String> items) {
        if (!Set.of("coreConcepts", "teachingSubjects", "certifications").contains(key)) {
            throw new IllegalArgumentException("Unknown list key: " + key);
        }
        List<String> clean = items == null ? List.of() : items.stream()
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
        tagListRepo.save(new TagListEntity(key, writeJson(clean)));
        return clean;
    }

    // Messages Inbox
    @Transactional
    public ContactMessageEntity createMessage(String name, String email, String message) {
        ContactMessageEntity entity = new ContactMessageEntity();
        entity.setId("msg-" + UUID.randomUUID().toString().substring(0, 8));
        entity.setName(name.trim());
        entity.setEmail(email.trim());
        entity.setMessage(message.trim());
        entity.setRead(false);
        entity.setCreatedAt(Instant.now());
        return messageRepo.save(entity);
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMessages() {
        return messageRepo.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toMessageMap).toList();
    }

    @Transactional
    public Map<String, Object> setMessageRead(String id, boolean isRead) {
        ContactMessageEntity entity = messageRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Message not found"));
        entity.setRead(isRead);
        return toMessageMap(messageRepo.save(entity));
    }

    @Transactional
    public void deleteMessage(String id) {
        messageRepo.deleteById(id);
    }

    // Mappers
    private ProjectEntity fromProjectMap(Map<String, Object> m, int order) {
        ProjectEntity e = new ProjectEntity();
        e.setId(ensureId(m.get("id"), "proj"));
        e.setTitle(str(m.get("title")));
        e.setCategory(defaultStr(m.get("category"), "Full Stack"));
        e.setYear(defaultStr(m.get("year"), String.valueOf(Calendar.getInstance().get(Calendar.YEAR))));
        e.setSummary(str(m.get("summary")));
        e.setProblem(str(m.get("problem")));
        e.setSolution(str(m.get("solution")));
        e.setHighlightsJson(writeJson(toStringList(m.get("highlights"))));
        e.setStackJson(writeJson(toStringList(m.get("stack"))));
        e.setGithubUrl(str(m.get("githubUrl")));
        e.setLiveUrl(blankToNull(m.get("liveUrl")));
        e.setPreviewKind(defaultStr(m.get("previewKind"), "generic"));
        e.setImageUrl(blankToNull(m.get("imageUrl")));
        e.setFeatured(bool(m.get("featured"), false));
        e.setPublished(bool(m.get("isPublished"), true));
        e.setSortOrder(order);
        e.setUpdatedAt(Instant.now());
        return e;
    }

    private ExperienceEntity fromExperienceMap(Map<String, Object> m, int order) {
        ExperienceEntity e = new ExperienceEntity();
        e.setId(ensureId(m.get("id"), "exp"));
        e.setRole(str(m.get("role")));
        e.setDepartment(blankToNull(m.get("department")));
        e.setOrganization(str(m.get("organization")));
        e.setLocation(str(m.get("location")));
        e.setPeriod(str(m.get("period")));
        e.setType(defaultStr(m.get("type"), "Engineering"));
        e.setBulletsJson(writeJson(toStringList(m.get("bullets"))));
        e.setPublished(bool(m.get("isPublished"), true));
        e.setSortOrder(order);
        e.setUpdatedAt(Instant.now());
        return e;
    }

    private Map<String, Object> toProjectMap(ProjectEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("title", e.getTitle());
        m.put("category", e.getCategory());
        m.put("year", e.getYear());
        m.put("summary", e.getSummary());
        m.put("problem", e.getProblem());
        m.put("solution", e.getSolution());
        m.put("highlights", readStringList(e.getHighlightsJson()));
        m.put("stack", readStringList(e.getStackJson()));
        m.put("githubUrl", e.getGithubUrl());
        if (e.getLiveUrl() != null && !e.getLiveUrl().isBlank()) m.put("liveUrl", e.getLiveUrl());
        m.put("previewKind", e.getPreviewKind());
        if (e.getImageUrl() != null && !e.getImageUrl().isBlank()) m.put("imageUrl", e.getImageUrl());
        m.put("featured", e.isFeatured());
        m.put("isPublished", e.isPublished());
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toExperienceMap(ExperienceEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("role", e.getRole());
        if (e.getDepartment() != null && !e.getDepartment().isBlank()) m.put("department", e.getDepartment());
        m.put("organization", e.getOrganization());
        m.put("location", e.getLocation());
        m.put("period", e.getPeriod());
        m.put("type", e.getType());
        m.put("bullets", readStringList(e.getBulletsJson()));
        m.put("isPublished", e.isPublished());
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toEducationMap(EducationEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("degree", e.getDegree());
        m.put("institution", e.getInstitution());
        m.put("period", e.getPeriod());
        m.put("detail", e.getDetail());
        m.put("note", e.getNote());
        m.put("isPublished", e.isPublished());
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toSkillGroupMap(SkillGroupEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("label", e.getLabel());
        m.put("description", e.getDescription());
        m.put("skills", readStringList(e.getSkillsJson()));
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toCourseMap(CourseEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("code", e.getCode());
        m.put("title", e.getTitle());
        m.put("summary", e.getSummary());
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toLanguageMap(LanguageEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("name", e.getName());
        m.put("level", e.getLevel());
        m.put("sortOrder", e.getSortOrder());
        return m;
    }

    private Map<String, Object> toMessageMap(ContactMessageEntity e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("name", e.getName());
        m.put("email", e.getEmail());
        m.put("message", e.getMessage());
        m.put("isRead", e.isRead());
        m.put("createdAt", e.getCreatedAt().toString());
        return m;
    }

    // JSON helpers
    private String writeJson(Object obj) {
        try {
            return mapper.writeValueAsString(obj);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to serialize JSON", e);
        }
    }

    private Map<String, Object> readMap(String json) {
        if (json == null || json.isBlank()) return new LinkedHashMap<>();
        try {
            return mapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return new LinkedHashMap<>();
        }
    }

    private List<String> readStringList(String json) {
        if (json == null || json.isBlank()) return new ArrayList<>();
        try {
            return mapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    private List<String> toStringList(Object val) {
        if (val instanceof List<?> list) {
            return list.stream().filter(Objects::nonNull).map(String::valueOf).toList();
        }
        return List.of();
    }

    private String ensureId(Object raw, String prefix) {
        String s = str(raw).trim();
        return s.isEmpty() ? prefix + "-" + UUID.randomUUID().toString().substring(0, 8) : s;
    }

    private String str(Object o) { return o == null ? "" : String.valueOf(o); }
    private String defaultStr(Object o, String fallback) {
        String s = str(o).trim();
        return s.isEmpty() ? fallback : s;
    }
    private String blankToNull(Object o) {
        String s = str(o).trim();
        return s.isEmpty() ? null : s;
    }
    private boolean bool(Object o, boolean fallback) {
        if (o instanceof Boolean b) return b;
        return fallback;
    }
    private int toInt(Object o, int fallback) {
        if (o instanceof Number n) return n.intValue();
        return fallback;
    }
}

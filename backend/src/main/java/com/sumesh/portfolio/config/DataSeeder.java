package com.sumesh.portfolio.config;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.sumesh.portfolio.entity.AdminUser;
import com.sumesh.portfolio.repository.AdminUserRepository;
import com.sumesh.portfolio.repository.PortfolioProfileRepository;
import com.sumesh.portfolio.service.PortfolioService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;
import java.util.Map;

/**
 * Seeds the single admin account and initial portfolio snapshot on first boot only.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final AdminUserRepository adminRepo;
    private final PortfolioProfileRepository profileRepo;
    private final PortfolioService portfolioService;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper mapper;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.name}")
    private String adminName;

    @Value("${app.admin.initial-password}")
    private String initialPassword;

    public DataSeeder(
            AdminUserRepository adminRepo,
            PortfolioProfileRepository profileRepo,
            PortfolioService portfolioService,
            PasswordEncoder passwordEncoder,
            ObjectMapper mapper
    ) {
        this.adminRepo = adminRepo;
        this.profileRepo = profileRepo;
        this.portfolioService = portfolioService;
        this.passwordEncoder = passwordEncoder;
        this.mapper = mapper;
    }

    @Override
    @SuppressWarnings("unchecked")
    public void run(String... args) throws Exception {
        if (adminRepo.count() == 0) {
            adminRepo.save(new AdminUser(
                    adminEmail.trim(),
                    adminName.trim(),
                    passwordEncoder.encode(initialPassword)
            ));
            log.info("Seeded initial admin user: {}", adminEmail);
        }

        if (profileRepo.count() == 0) {
            ClassPathResource resource = new ClassPathResource("seed-portfolio.json");
            if (resource.exists()) {
                try (InputStream in = resource.getInputStream()) {
                    Map<String, Object> seed = mapper.readValue(in, new TypeReference<>() {});
                    if (seed.get("profile") instanceof Map<?, ?> profile) {
                        portfolioService.saveProfile((Map<String, Object>) profile);
                    }
                    if (seed.get("projects") instanceof List<?> projects) {
                        portfolioService.replaceProjects((List<Map<String, Object>>) projects);
                    }
                    if (seed.get("experiences") instanceof List<?> experiences) {
                        portfolioService.replaceExperiences((List<Map<String, Object>>) experiences);
                    }
                    if (seed.get("educations") instanceof List<?> educations) {
                        portfolioService.replaceEducations((List<Map<String, Object>>) educations);
                    }
                    if (seed.get("skillGroups") instanceof List<?> skillGroups) {
                        portfolioService.replaceSkillGroups((List<Map<String, Object>>) skillGroups);
                    }
                    if (seed.get("coursesTaught") instanceof List<?> courses) {
                        portfolioService.replaceCourses((List<Map<String, Object>>) courses);
                    }
                    if (seed.get("languages") instanceof List<?> languages) {
                        portfolioService.replaceLanguages((List<Map<String, Object>>) languages);
                    }
                    if (seed.get("coreConcepts") instanceof List<?> core) {
                        portfolioService.saveTagList("coreConcepts", (List<String>) core);
                    }
                    if (seed.get("teachingSubjects") instanceof List<?> subjects) {
                        portfolioService.saveTagList("teachingSubjects", (List<String>) subjects);
                    }
                    if (seed.get("certifications") instanceof List<?> certs) {
                        portfolioService.saveTagList("certifications", (List<String>) certs);
                    }
                    if (seed.get("siteSettings") instanceof Map<?, ?> settings) {
                        portfolioService.saveSettings((Map<String, Object>) settings);
                    }
                    log.info("Seeded initial portfolio content from seed-portfolio.json");
                }
            }
        }
    }
}

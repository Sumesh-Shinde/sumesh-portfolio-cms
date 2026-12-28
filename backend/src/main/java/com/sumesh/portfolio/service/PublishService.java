package com.sumesh.portfolio.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Publishes the latest published snapshot JSON directly into GitHub
 * (public/portfolio-snapshot.json) and/or triggers a Vercel Deploy Hook
 * so public visitors load 100% static data from Vercel CDN with ZERO backend requests!
 */
@Service
public class PublishService {

    private final PortfolioService portfolioService;
    private final ObjectMapper mapper;
    private final RestClient restClient = RestClient.create();

    @Value("${app.publish.github-token:}")
    private String githubToken;

    @Value("${app.publish.github-repo:}")
    private String githubRepo;

    @Value("${app.publish.github-branch:main}")
    private String githubBranch;

    @Value("${app.publish.snapshot-path:public/portfolio-snapshot.json}")
    private String snapshotPath;

    @Value("${app.publish.vercel-deploy-hook-url:}")
    private String vercelDeployHookUrl;

    public PublishService(PortfolioService portfolioService, ObjectMapper mapper) {
        this.portfolioService = portfolioService;
        this.mapper = mapper;
    }

    public Map<String, Object> publish() {
        Map<String, Object> snapshot = portfolioService.buildSnapshot(true);
        boolean githubCommitted = false;
        boolean deployHookTriggered = false;
        StringBuilder message = new StringBuilder();

        try {
            String prettyJson = mapper.writerWithDefaultPrettyPrinter().writeValueAsString(snapshot);

            if (!githubToken.isBlank() && !githubRepo.isBlank()) {
                commitToGitHub(prettyJson);
                githubCommitted = true;
                message.append("Committed updated ").append(snapshotPath).append(" to GitHub (").append(githubRepo).append("). ");
            }

            if (!vercelDeployHookUrl.isBlank()) {
                restClient.post()
                        .uri(vercelDeployHookUrl)
                        .retrieve()
                        .toBodilessEntity();
                deployHookTriggered = true;
                message.append("Triggered Vercel rebuild hook.");
            }

            if (!githubCommitted && !deployHookTriggered) {
                message.append("Saved in TiDB! Configure GITHUB_TOKEN + GITHUB_REPO (or VERCEL_DEPLOY_HOOK_URL) to auto-publish to Vercel CDN, or download the JSON snapshot manually.");
            }

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", true);
            result.put("message", message.toString().trim());
            result.put("githubCommitted", githubCommitted);
            result.put("deployHookTriggered", deployHookTriggered);
            result.put("publishedAt", Instant.now().toString());
            return result;
        } catch (Exception e) {
            throw new IllegalStateException("Publish failed: " + e.getMessage(), e);
        }
    }

    @SuppressWarnings("unchecked")
    private void commitToGitHub(String jsonContent) {
        String apiUrl = "https://api.github.com/repos/" + githubRepo + "/contents/" + snapshotPath;

        String existingSha = null;
        try {
            Map<String, Object> existing = restClient.get()
                    .uri(apiUrl + "?ref=" + githubBranch)
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
                    .header(HttpHeaders.ACCEPT, "application/vnd.github+json")
                    .retrieve()
                    .body(Map.class);
            if (existing != null && existing.get("sha") != null) {
                existingSha = String.valueOf(existing.get("sha"));
            }
        } catch (Exception ignored) {
            // File might not exist yet in the repo — GitHub PUT creates it without sha
        }

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("message", "chore(cms): publish portfolio snapshot (" + Instant.now() + ")");
        body.put("content", Base64.getEncoder().encodeToString(jsonContent.getBytes(StandardCharsets.UTF_8)));
        body.put("branch", githubBranch);
        if (existingSha != null) {
            body.put("sha", existingSha);
        }

        restClient.put()
                .uri(apiUrl)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken)
                .header(HttpHeaders.ACCEPT, "application/vnd.github+json")
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .toBodilessEntity();
    }
}

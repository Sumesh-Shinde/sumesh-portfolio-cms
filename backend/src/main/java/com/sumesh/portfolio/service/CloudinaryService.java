package com.sumesh.portfolio.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Signed server-side uploads to Cloudinary (keeps API secret strictly on the backend).
 * Supports both images (project thumbnails) and raw PDFs (resume).
 */
@Service
public class CloudinaryService {

    private final RestClient restClient = RestClient.create();

    @Value("${app.cloudinary.cloud-name:}")
    private String cloudName;

    @Value("${app.cloudinary.api-key:}")
    private String apiKey;

    @Value("${app.cloudinary.api-secret:}")
    private String apiSecret;

    @SuppressWarnings("unchecked")
    public Map<String, Object> upload(MultipartFile file, String folder) {
        if (cloudName.isBlank() || apiKey.isBlank() || apiSecret.isBlank()) {
            throw new IllegalStateException(
                    "Cloudinary is not configured yet. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
            );
        }

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a file to upload.");
        }

        String safeFolder = "resume".equalsIgnoreCase(folder) ? "portfolio/resume" : "portfolio/projects";
        String resourceType = "resume".equalsIgnoreCase(folder) ? "raw" : "image";
        long timestamp = Instant.now().getEpochSecond();

        try {
            String paramsToSign = "folder=" + safeFolder + "&timestamp=" + timestamp + apiSecret;
            String signature = sha1Hex(paramsToSign);

            ByteArrayResource resource = new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename() != null ? file.getOriginalFilename() : "upload";
                }
            };

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("file", resource);
            body.add("api_key", apiKey);
            body.add("timestamp", String.valueOf(timestamp));
            body.add("folder", safeFolder);
            body.add("signature", signature);

            String url = "https://api.cloudinary.com/v1_1/" + cloudName + "/" + resourceType + "/upload";
            Map<String, Object> res = restClient.post()
                    .uri(url)
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(body)
                    .retrieve()
                    .body(Map.class);

            if (res == null || res.get("secure_url") == null) {
                throw new IllegalStateException("Cloudinary upload returned an unexpected response.");
            }

            Map<String, Object> out = new LinkedHashMap<>();
            out.put("url", String.valueOf(res.get("secure_url")));
            out.put("publicId", String.valueOf(res.getOrDefault("public_id", "")));
            out.put("resourceType", resourceType);
            return out;
        } catch (IllegalStateException e) {
            throw e;
        } catch (Exception e) {
            throw new IllegalStateException("Upload failed: " + e.getMessage(), e);
        }
    }

    private String sha1Hex(String input) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-1");
        byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
        return HexFormat.of().formatHex(hash);
    }
}

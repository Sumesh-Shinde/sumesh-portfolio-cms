package com.sumesh.portfolio.controller;

import com.sumesh.portfolio.service.PortfolioService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicPortfolioController {

    private final PortfolioService portfolioService;

    public PublicPortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    public record ContactRequest(
            @NotBlank @Size(max = 160) String name,
            @NotBlank @Email @Size(max = 200) String email,
            @NotBlank @Size(max = 4000) String message
    ) {}

    @GetMapping("/portfolio")
    public Map<String, Object> getPublishedPortfolio() {
        return portfolioService.buildSnapshot(true);
    }

    @PostMapping("/messages")
    public Map<String, Object> submitMessage(@Valid @RequestBody ContactRequest request) {
        portfolioService.createMessage(request.name(), request.email(), request.message());
        return Map.of("success", true);
    }
}

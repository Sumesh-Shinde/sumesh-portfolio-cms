package com.sumesh.portfolio.controller;

import com.sumesh.portfolio.entity.AdminUser;
import com.sumesh.portfolio.repository.AdminUserRepository;
import com.sumesh.portfolio.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authManager;
    private final AdminUserRepository adminRepo;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(
            AuthenticationManager authManager,
            AdminUserRepository adminRepo,
            JwtService jwtService,
            PasswordEncoder passwordEncoder
    ) {
        this.authManager = authManager;
        this.adminRepo = adminRepo;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String password
    ) {}

    public record ChangePasswordRequest(
            @NotBlank String currentPassword,
            @NotBlank @Size(min = 8, message = "New password must be at least 8 characters") String newPassword
    ) {}

    @PostMapping("/login")
    public Map<String, Object> login(@Valid @RequestBody LoginRequest request) {
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().trim(), request.password())
        );

        AdminUser user = adminRepo.findByEmailIgnoreCase(request.email().trim())
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found."));

        String token = jwtService.generateToken(user.getEmail(), user.getRole());

        return Map.of(
                "token", token,
                "user", Map.of(
                        "email", user.getEmail(),
                        "name", user.getName(),
                        "role", "ADMIN"
                )
        );
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication authentication) {
        AdminUser user = adminRepo.findByEmailIgnoreCase(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found."));

        return Map.of(
                "email", user.getEmail(),
                "name", user.getName(),
                "role", "ADMIN"
        );
    }

    @PostMapping("/change-password")
    public Map<String, Object> changePassword(
            Authentication authentication,
            @Valid @RequestBody ChangePasswordRequest request
    ) {
        AdminUser user = adminRepo.findByEmailIgnoreCase(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found."));

        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }

        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        adminRepo.save(user);
        return Map.of("message", "Password updated successfully.");
    }
}

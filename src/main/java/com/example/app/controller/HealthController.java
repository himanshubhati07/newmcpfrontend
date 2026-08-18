package com.example.app.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @Tag(name = "Health")
public class HealthController {
    @GetMapping({"/health", "/health/"}) @Operation(summary = "Get application health")
    public Map<String, String> health() { return Map.of("status", "ok"); }
}

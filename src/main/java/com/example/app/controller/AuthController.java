package com.example.app.controller;

import com.example.app.dto.*;
import com.example.app.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/auth") @RequiredArgsConstructor
@Tag(name = "Authentication")
public class AuthController {
    private final AuthService service;
    @PostMapping("/login") @Operation(summary = "Log in with username and password")
    public ResponseEntity<JwtResponse> login(@Valid @RequestBody LoginRequest request) { return ResponseEntity.ok(service.login(request)); }
    @PostMapping("/register") @Operation(summary = "Register a login account")
    public ResponseEntity<JwtResponse> register(@Valid @RequestBody RegisterRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(service.register(request)); }
}

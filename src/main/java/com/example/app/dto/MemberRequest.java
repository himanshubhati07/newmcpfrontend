package com.example.app.dto;

import jakarta.validation.constraints.*;

public record MemberRequest(
        @NotBlank @Size(max = 120) String name,
        @NotBlank @Email @Size(max = 255) String email) {}

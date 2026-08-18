package com.example.app.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(@NotBlank @Size(max=80) String username, @NotBlank @Size(min=8, max=100) String password) {}

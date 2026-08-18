package com.example.app.dto;

import jakarta.validation.constraints.*;

public record ExerciseRequest(
        @NotBlank @Size(max = 120) String name,
        @NotBlank String instructions,
        @Size(max = 2048) String imageUrl) {}

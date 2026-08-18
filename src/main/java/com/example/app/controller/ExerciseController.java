package com.example.app.controller;

import com.example.app.dto.*;
import com.example.app.service.ExerciseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/exercises") @RequiredArgsConstructor
@Tag(name = "Exercises")
public class ExerciseController {
    private final ExerciseService service;
    @GetMapping @Operation(summary = "List exercises")
    public Page<ExerciseResponse> list(@RequestParam(defaultValue="0") int offset, @RequestParam(defaultValue="20") int limit) { return service.list(page(offset, limit)); }
    @GetMapping("/{id}") @Operation(summary = "Get an exercise")
    public ExerciseResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @Operation(summary = "Create an exercise")
    public ResponseEntity<ExerciseResponse> create(@Valid @RequestBody ExerciseRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request)); }
    @PutMapping("/{id}") @Operation(summary = "Update an exercise")
    public ExerciseResponse update(@PathVariable Long id, @Valid @RequestBody ExerciseRequest request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @Operation(summary = "Delete an exercise")
    public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
    private Pageable page(int offset, int limit) { int size = Math.min(Math.max(limit, 1), 100); return PageRequest.of(Math.max(offset, 0) / size, size, Sort.by("id")); }
}

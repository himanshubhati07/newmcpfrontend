package com.example.app.controller;

import com.example.app.dto.*;
import com.example.app.service.MemberService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/members") @RequiredArgsConstructor
@Tag(name = "Members")
public class MemberController {
    private final MemberService service;
    @GetMapping @Operation(summary = "List members")
    public Page<MemberResponse> list(@RequestParam(defaultValue="0") int offset, @RequestParam(defaultValue="20") int limit) { return service.list(page(offset, limit)); }
    @GetMapping("/{id}") @Operation(summary = "Get a member")
    public MemberResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @Operation(summary = "Create a member")
    public ResponseEntity<MemberResponse> create(@Valid @RequestBody MemberRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request)); }
    @PutMapping("/{id}") @Operation(summary = "Update a member")
    public MemberResponse update(@PathVariable Long id, @Valid @RequestBody MemberRequest request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @Operation(summary = "Delete a member")
    public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
    private Pageable page(int offset, int limit) { int size = Math.min(Math.max(limit, 1), 100); return PageRequest.of(Math.max(offset, 0) / size, size, Sort.by("id")); }
}

package com.example.app.controller;

import com.example.app.dto.*;
import com.example.app.service.CheckInService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/check-ins") @RequiredArgsConstructor
@Tag(name = "Check-ins")
public class CheckInController {
    private final CheckInService service;
    @GetMapping @Operation(summary = "List check-in and check-out records")
    public Page<CheckInRecordResponse> list(@RequestParam(defaultValue="0") int offset, @RequestParam(defaultValue="20") int limit) { return service.list(page(offset, limit)); }
    @PostMapping @Operation(summary = "Check a member in")
    public ResponseEntity<CheckInRecordResponse> checkIn(@Valid @RequestBody CheckInRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(service.checkIn(request.memberId())); }
    @PutMapping("/{memberId}/check-out") @Operation(summary = "Check a member out")
    public CheckInRecordResponse checkOut(@PathVariable Long memberId) { return service.checkOut(memberId); }
    @GetMapping("/current-count") @Operation(summary = "Get current checked-in member count")
    public CurrentCountResponse currentCount() { return service.currentCount(); }
    private Pageable page(int offset, int limit) { int size = Math.min(Math.max(limit, 1), 100); return PageRequest.of(Math.max(offset, 0) / size, size, Sort.by(Sort.Direction.DESC, "checkInTime")); }
}

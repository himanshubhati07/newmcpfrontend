package com.example.app.dto;

import java.time.OffsetDateTime;

public record CheckInRecordResponse(Long id, Long memberId, OffsetDateTime checkInTime, OffsetDateTime checkOutTime) {}

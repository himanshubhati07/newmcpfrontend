package com.example.app.dto;
import java.time.Instant;
public record CheckInRecordResponse(Long id,Long memberId,String memberName,Instant checkedInAt,Instant checkedOutAt) {}

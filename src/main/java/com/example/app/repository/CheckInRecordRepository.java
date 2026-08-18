package com.example.app.repository;

import com.example.app.entity.CheckInRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CheckInRecordRepository extends JpaRepository<CheckInRecord, Long> {
    Optional<CheckInRecord> findFirstByMemberIdAndCheckOutTimeIsNullOrderByCheckInTimeDesc(Long memberId);
    long countByCheckOutTimeIsNull();
}

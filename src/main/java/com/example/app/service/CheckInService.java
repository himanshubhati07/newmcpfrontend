package com.example.app.service;

import com.example.app.dto.*;
import com.example.app.entity.CheckInRecord;
import com.example.app.repository.CheckInRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.time.OffsetDateTime;

@Service @RequiredArgsConstructor
public class CheckInService {
    private final CheckInRecordRepository repository;
    private final MemberService memberService;
    public Page<CheckInRecordResponse> list(Pageable pageable) { return repository.findAll(pageable).map(this::map); }
    @Transactional
    public CheckInRecordResponse checkIn(Long memberId) {
        if (repository.findFirstByMemberIdAndCheckOutTimeIsNullOrderByCheckInTimeDesc(memberId).isPresent())
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Member is already checked in");
        CheckInRecord record = new CheckInRecord();
        record.setMember(memberService.findEntity(memberId));
        record.setCheckInTime(OffsetDateTime.now());
        return map(repository.save(record));
    }
    @Transactional
    public CheckInRecordResponse checkOut(Long memberId) {
        CheckInRecord record = repository.findFirstByMemberIdAndCheckOutTimeIsNullOrderByCheckInTimeDesc(memberId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.CONFLICT, "Member is not checked in"));
        record.setCheckOutTime(OffsetDateTime.now());
        return map(repository.save(record));
    }
    public CurrentCountResponse currentCount() { return new CurrentCountResponse(repository.countByCheckOutTimeIsNull()); }
    private CheckInRecordResponse map(CheckInRecord r) { return new CheckInRecordResponse(r.getId(), r.getMember().getId(), r.getCheckInTime(), r.getCheckOutTime()); }
}

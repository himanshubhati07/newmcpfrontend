package com.example.app.repository;
import com.example.app.entity.CheckInRecord; import java.util.Optional; import org.springframework.data.jpa.repository.JpaRepository;
public interface CheckInRecordRepository extends JpaRepository<CheckInRecord,Long>{ Optional<CheckInRecord> findFirstByMemberIdAndCheckedOutAtIsNullOrderByCheckedInAtDesc(Long memberId); long countByCheckedOutAtIsNull(); }

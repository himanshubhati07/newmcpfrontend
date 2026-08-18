package com.example.app.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "check_in_records")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class CheckInRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;
    @Column(name = "check_in_time", nullable = false)
    private OffsetDateTime checkInTime;
    @Column(name = "check_out_time")
    private OffsetDateTime checkOutTime;
}

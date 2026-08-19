package com.example.app.entity;
import jakarta.persistence.*; import java.time.Instant;
@Entity @Table(name="check_in_records")
public class CheckInRecord {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="member_id", nullable=false) private Member member;
 @Column(name="checked_in_at", nullable=false) private Instant checkedInAt;
 @Column(name="checked_out_at") private Instant checkedOutAt;
 public Long getId(){return id;} public void setId(Long id){this.id=id;} public Member getMember(){return member;} public void setMember(Member v){member=v;} public Instant getCheckedInAt(){return checkedInAt;} public void setCheckedInAt(Instant v){checkedInAt=v;} public Instant getCheckedOutAt(){return checkedOutAt;} public void setCheckedOutAt(Instant v){checkedOutAt=v;}
}
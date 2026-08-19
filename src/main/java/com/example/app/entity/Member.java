package com.example.app.entity;
import jakarta.persistence.*; import java.util.*; import com.fasterxml.jackson.annotation.JsonIgnore;
@Entity @Table(name="members")
public class Member {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false, length=120) private String name;
 @OneToMany(mappedBy="member", cascade=CascadeType.ALL, orphanRemoval=true) @JsonIgnore private List<CheckInRecord> checkInRecords=new ArrayList<>();
 public Long getId(){return id;} public void setId(Long id){this.id=id;} public String getName(){return name;} public void setName(String v){name=v;} public List<CheckInRecord> getCheckInRecords(){return checkInRecords;} public void setCheckInRecords(List<CheckInRecord> v){checkInRecords=v;}
}
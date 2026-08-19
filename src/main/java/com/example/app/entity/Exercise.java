package com.example.app.entity;
import jakarta.persistence.*;
@Entity @Table(name="exercises")
public class Exercise {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false, unique=true, length=120) private String name;
 @Column(nullable=false, columnDefinition="TEXT") private String instructions;
 @Column(name="image_url", length=2048) private String imageUrl;
 public Long getId(){return id;} public void setId(Long id){this.id=id;} public String getName(){return name;} public void setName(String v){name=v;} public String getInstructions(){return instructions;} public void setInstructions(String v){instructions=v;} public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
}
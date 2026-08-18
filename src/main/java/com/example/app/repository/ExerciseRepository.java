package com.example.app.repository;

import com.example.app.entity.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {
    boolean existsByNameIgnoreCase(String name);
}

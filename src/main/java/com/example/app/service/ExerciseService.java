package com.example.app.service;

import com.example.app.dto.*;
import com.example.app.entity.Exercise;
import com.example.app.repository.ExerciseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service @RequiredArgsConstructor
public class ExerciseService {
    private final ExerciseRepository repository;
    public Page<ExerciseResponse> list(Pageable pageable) { return repository.findAll(pageable).map(this::map); }
    public ExerciseResponse get(Long id) { return map(find(id)); }
    public ExerciseResponse create(ExerciseRequest request) {
        if (repository.existsByNameIgnoreCase(request.name())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Exercise name already exists");
        Exercise e = new Exercise(); updateEntity(e, request); return map(repository.save(e));
    }
    public ExerciseResponse update(Long id, ExerciseRequest request) {
        Exercise e = find(id);
        if (!e.getName().equalsIgnoreCase(request.name()) && repository.existsByNameIgnoreCase(request.name())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Exercise name already exists");
        updateEntity(e, request); return map(repository.save(e));
    }
    public void delete(Long id) { repository.delete(find(id)); }
    private Exercise find(Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Exercise not found")); }
    private void updateEntity(Exercise e, ExerciseRequest r) { e.setName(r.name().trim()); e.setInstructions(r.instructions().trim()); e.setImageUrl(r.imageUrl()); }
    private ExerciseResponse map(Exercise e) { return new ExerciseResponse(e.getId(), e.getName(), e.getInstructions(), e.getImageUrl()); }
}

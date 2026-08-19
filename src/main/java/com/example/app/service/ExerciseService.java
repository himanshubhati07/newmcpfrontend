package com.example.app.service;
import com.example.app.dto.*; import com.example.app.entity.Exercise; import com.example.app.repository.ExerciseRepository; import org.springframework.data.domain.*; import org.springframework.stereotype.Service; import org.springframework.web.server.ResponseStatusException; import static org.springframework.http.HttpStatus.*;
@Service public class ExerciseService {
 private final ExerciseRepository repo; public ExerciseService(ExerciseRepository r){repo=r;}
 private ExerciseResponse map(Exercise e){return new ExerciseResponse(e.getId(),e.getName(),e.getInstructions(),e.getImageUrl());}
 public ExerciseResponse create(ExerciseRequest r){if(repo.existsByName(r.name()))throw new ResponseStatusException(CONFLICT,"Exercise name already exists"); Exercise e=new Exercise(); apply(e,r); return map(repo.save(e));}
 public Page<ExerciseResponse> list(Pageable p){return repo.findAll(p).map(this::map);} public ExerciseResponse get(Long id){return map(entity(id));}
 public ExerciseResponse update(Long id,ExerciseRequest r){Exercise e=entity(id); apply(e,r); return map(repo.save(e));} public void delete(Long id){repo.delete(entity(id));}
 private Exercise entity(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(NOT_FOUND,"Exercise not found"));} private void apply(Exercise e,ExerciseRequest r){e.setName(r.name());e.setInstructions(r.instructions());e.setImageUrl(r.imageUrl());}
}
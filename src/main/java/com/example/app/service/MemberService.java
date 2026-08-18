package com.example.app.service;

import com.example.app.dto.*;
import com.example.app.entity.Member;
import com.example.app.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service @RequiredArgsConstructor
public class MemberService {
    private final MemberRepository repository;
    public Page<MemberResponse> list(Pageable pageable) { return repository.findAll(pageable).map(this::map); }
    public MemberResponse get(Long id) { return map(find(id)); }
    public MemberResponse create(MemberRequest request) {
        if (repository.existsByEmailIgnoreCase(request.email())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        Member m = new Member(); updateEntity(m, request); return map(repository.save(m));
    }
    public MemberResponse update(Long id, MemberRequest request) {
        Member m = find(id);
        if (!m.getEmail().equalsIgnoreCase(request.email()) && repository.existsByEmailIgnoreCase(request.email())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        updateEntity(m, request); return map(repository.save(m));
    }
    public void delete(Long id) { repository.delete(find(id)); }
    public Member findEntity(Long id) { return find(id); }
    private Member find(Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Member not found")); }
    private void updateEntity(Member m, MemberRequest r) { m.setName(r.name().trim()); m.setEmail(r.email().trim().toLowerCase()); }
    private MemberResponse map(Member m) { return new MemberResponse(m.getId(), m.getName(), m.getEmail()); }
}

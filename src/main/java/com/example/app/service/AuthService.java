package com.example.app.service;

import com.example.app.dto.*;
import com.example.app.entity.UserAccount;
import com.example.app.repository.UserAccountRepository;
import com.example.app.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service @RequiredArgsConstructor
public class AuthService {
    private final UserAccountRepository repository;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    public JwtResponse login(LoginRequest request) {
        UserAccount user = repository.findByUsername(request.username())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password"));
        if (!encoder.matches(request.password(), user.getPassword())) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password");
        return token(user.getUsername());
    }
    public JwtResponse register(RegisterRequest request) {
        if (repository.existsByUsername(request.username())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Username already exists");
        UserAccount user = new UserAccount(); user.setUsername(request.username().trim()); user.setPassword(encoder.encode(request.password()));
        UserAccount saved = repository.save(user); return token(saved.getUsername());
    }
    private JwtResponse token(String username) { return new JwtResponse(jwtUtil.generateToken(username), "Bearer", 3600); }
}

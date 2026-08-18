package com.example.app.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;

@Component
public class JwtUtil {
    private static final long EXPIRY_MILLIS = 60 * 60 * 1000L;
    private final SecretKey key;

    public JwtUtil(@Value("${JWT_SECRET:change-me-in-production-gym-mcp-secret-key-2024}") String secret) {
        String safeSecret = (secret == null || secret.length() < 32)
                ? "change-me-in-production-gym-mcp-secret-key-2024" : secret;
        this.key = Keys.hmacShaKeyFor(safeSecret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String username) {
        Instant now = Instant.now();
        return Jwts.builder().subject(username).issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(EXPIRY_MILLIS))).signWith(key).compact();
    }

    public String extractUsername(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();
    }

    public boolean isValid(String token) {
        try { Jwts.parser().verifyWith(key).build().parseSignedClaims(token); return true; }
        catch (JwtException | IllegalArgumentException ex) { return false; }
    }
}

package com.example.app.dto;
public record JwtResponse(String token, String tokenType, long expiresIn) { public JwtResponse(String token,long expiresIn){this(token,"Bearer",expiresIn);} }

package com.example.app.controller;
import io.swagger.v3.oas.annotations.Operation; import io.swagger.v3.oas.annotations.tags.Tag; import java.util.Map; import org.springframework.http.ResponseEntity; import org.springframework.web.bind.annotation.*;
@RestController @Tag(name="Health") public class HealthController { @GetMapping({"/health","/health/"}) @Operation(summary="Check API health") public ResponseEntity<Map<String,String>> health(){return ResponseEntity.ok(Map.of("status","ok"));} }

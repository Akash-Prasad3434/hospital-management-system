package com.HMS.Hospital.auth;

import com.HMS.Hospital.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody Map<String, String> body) {

        // check if email already exists
        if (userRepository.findByEmail(
                body.get("email")).isPresent()) {
            return ResponseEntity.badRequest()
                    .body("Email already registered");
        }

        User user = new User(
                body.get("name"),
                body.get("email"),
                passwordEncoder.encode(body.get("password")),
                body.getOrDefault("role", "PATIENT")
        );

        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> body) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            body.get("email"),
                            body.get("password")
                    )
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401)
                    .body("Invalid email or password");
        }

        String token = jwtUtil.generateToken(body.get("email"));
        return ResponseEntity.ok(Map.of("token", token));
    }
}
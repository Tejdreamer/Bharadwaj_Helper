package com.hms.controller;

import com.hms.model.User;
import com.hms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> credentials) {
        String userId = credentials.get("userId");
        String password = credentials.get("password");

        Optional<User> user = userRepository.findByUserId(userId);
        Map<String, String> response = new HashMap<>();

        if (user.isPresent() && user.get().getPassword().equals(password)) {
            response.put("message", "Login successful");
            response.put("status", "success");
            return ResponseEntity.ok(response);
        }

        response.put("message", "Invalid user ID or password. Please try again.");
        response.put("status", "error");
        return ResponseEntity.status(401).body(response);
    }
}

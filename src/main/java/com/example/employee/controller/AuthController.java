package com.example.employee.controller;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> user) {

        String username = user.get("username");
        String password = user.get("password");

        Map<String, String> response = new HashMap<>();

        if ("admin".equals(username) && "1234".equals(password)) {
            response.put("status", "success");
        } else {
            response.put("status", "fail");
        }

        return response;
    }
}

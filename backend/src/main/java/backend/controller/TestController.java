package backend.controller;

import backend.entity.User;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class TestController {

    @GetMapping("/api/test/protected")
    public Map<String, Object> protectedEndpoint(
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return Map.of(
                "message", "JWT authentication successful",
                "userId", user.getId(),
                "email", user.getEmail(),
                "fullName", user.getFullName(),
                "role", user.getRole().getName().name()
        );
    }
}
package com.somblood.controller;

import com.somblood.dto.UserResponse;
import com.somblood.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class UserController {

    private final UserService userService;

    @GetMapping
    public List<UserResponse> getAll() {
        return userService.getAll();
    }

    @GetMapping("/{id}")
    public UserResponse getById(@PathVariable Long id) {
        return userService.getById(id);
    }

    // Approve (enabled=true) or disable (enabled=false) a donor/hospital account
    @PutMapping("/{id}")
    public UserResponse updateEnabled(@PathVariable Long id, @RequestParam boolean enabled) {
        return userService.updateEnabled(id, enabled);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        userService.delete(id);
    }
}

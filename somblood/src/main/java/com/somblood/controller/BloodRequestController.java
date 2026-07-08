package com.somblood.controller;

import com.somblood.dto.BloodRequestRequest;
import com.somblood.dto.BloodRequestResponse;
import com.somblood.service.BloodRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class BloodRequestController {

    private final BloodRequestService bloodRequestService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_HOSPITAL')")
    public ResponseEntity<BloodRequestResponse> create(Authentication auth, @Valid @RequestBody BloodRequestRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(bloodRequestService.create(auth.getName(), request));
    }

    @GetMapping
    public List<BloodRequestResponse> getAll() {
        return bloodRequestService.getAll();
    }

    // Public: donors browsing emergency requests without logging in
    @GetMapping("/open")
    public List<BloodRequestResponse> getOpen() {
        return bloodRequestService.getOpen();
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public BloodRequestResponse update(@PathVariable Long id, Authentication auth, @Valid @RequestBody BloodRequestRequest request) {
        return bloodRequestService.update(id, auth.getName(), request);
    }

    @PatchMapping("/{id}/close")
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public BloodRequestResponse close(@PathVariable Long id, Authentication auth) {
        return bloodRequestService.close(id, auth.getName());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public void delete(@PathVariable Long id) {
        bloodRequestService.delete(id);
    }
}

package com.somblood.controller;

import com.somblood.dto.DonorRequest;
import com.somblood.dto.DonorResponse;
import com.somblood.service.DonorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donors")
@RequiredArgsConstructor
public class DonorController {

    private final DonorService donorService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_DONOR')")
    public ResponseEntity<DonorResponse> createProfile(Authentication auth, @Valid @RequestBody DonorRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donorService.createProfile(auth.getName(), request));
    }

    @GetMapping
    public List<DonorResponse> getAll() {
        return donorService.getAll();
    }

    @GetMapping("/{id}")
    public DonorResponse getById(@PathVariable Long id) {
        return donorService.getById(id);
    }

    @PutMapping("/{id}")
    public DonorResponse update(@PathVariable Long id, Authentication auth, @Valid @RequestBody DonorRequest request) {
        return donorService.update(id, auth.getName(), request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public void delete(@PathVariable Long id) {
        donorService.delete(id);
    }

    @GetMapping("/city/{city}")
    public List<DonorResponse> getByCity(@PathVariable String city) {
        return donorService.getByCity(city);
    }

    @GetMapping("/blood/{bloodType}")
    public List<DonorResponse> getByBloodType(@PathVariable String bloodType) {
        return donorService.getByBloodType(bloodType);
    }

    @GetMapping("/available")
    public List<DonorResponse> getAvailable() {
        return donorService.getAvailable();
    }

    @PatchMapping("/{id}/availability")
    public DonorResponse updateAvailability(@PathVariable Long id, Authentication auth, @RequestParam boolean available) {
        return donorService.updateAvailability(id, auth.getName(), available);
    }
}

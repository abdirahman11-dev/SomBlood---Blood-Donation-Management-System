package com.somblood.controller;

import com.somblood.dto.HospitalRequest;
import com.somblood.dto.HospitalResponse;
import com.somblood.service.HospitalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hospitals")
@RequiredArgsConstructor
public class HospitalController {

    private final HospitalService hospitalService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_HOSPITAL')")
    public ResponseEntity<HospitalResponse> createProfile(Authentication auth, @Valid @RequestBody HospitalRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hospitalService.createProfile(auth.getName(), request));
    }

    @GetMapping
    public List<HospitalResponse> getAll() {
        return hospitalService.getAll();
    }

    @GetMapping("/{id}")
    public HospitalResponse getById(@PathVariable Long id) {
        return hospitalService.getById(id);
    }

    @PutMapping("/{id}")
    public HospitalResponse update(@PathVariable Long id, Authentication auth, @Valid @RequestBody HospitalRequest request) {
        return hospitalService.update(id, auth.getName(), request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public void delete(@PathVariable Long id) {
        hospitalService.delete(id);
    }
}

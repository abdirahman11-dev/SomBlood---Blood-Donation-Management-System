package com.somblood.controller;

import com.somblood.dto.DonationRequest;
import com.somblood.dto.DonationResponse;
import com.somblood.service.DonationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations")
@RequiredArgsConstructor
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public ResponseEntity<DonationResponse> record(@Valid @RequestBody DonationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donationService.record(request));
    }

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public List<DonationResponse> getAll() {
        return donationService.getAll();
    }

    @GetMapping("/history/{donorId}")
    public List<DonationResponse> getHistory(@PathVariable Long donorId) {
        return donationService.getHistoryForDonor(donorId);
    }
}

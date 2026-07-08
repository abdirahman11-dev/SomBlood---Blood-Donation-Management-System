package com.somblood.controller;

import com.somblood.dto.BloodInventoryDto;
import com.somblood.service.BloodInventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class BloodInventoryController {

    private final BloodInventoryService bloodInventoryService;

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ROLE_HOSPITAL', 'ROLE_ADMIN')")
    public BloodInventoryDto upsert(@Valid @RequestBody BloodInventoryDto dto) {
        return bloodInventoryService.upsert(dto);
    }

    @GetMapping("/hospital/{hospitalId}")
    public List<BloodInventoryDto> getByHospital(@PathVariable Long hospitalId) {
        return bloodInventoryService.getByHospital(hospitalId);
    }
}

package com.somblood.controller;

import com.somblood.dto.BloodTypeDto;
import com.somblood.service.BloodTypeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blood-types")
@RequiredArgsConstructor
public class BloodTypeController {

    private final BloodTypeService bloodTypeService;

    @GetMapping
    public List<BloodTypeDto> getAll() {
        return bloodTypeService.getAll();
    }

    @GetMapping("/{id}")
    public BloodTypeDto getById(@PathVariable Long id) {
        return bloodTypeService.getById(id);
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public BloodTypeDto create(@Valid @RequestBody BloodTypeDto dto) {
        return bloodTypeService.create(dto);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public BloodTypeDto update(@PathVariable Long id, @Valid @RequestBody BloodTypeDto dto) {
        return bloodTypeService.update(id, dto);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public void delete(@PathVariable Long id) {
        bloodTypeService.delete(id);
    }
}

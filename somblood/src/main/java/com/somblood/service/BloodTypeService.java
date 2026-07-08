package com.somblood.service;

import com.somblood.dto.BloodTypeDto;

import java.util.List;

public interface BloodTypeService {
    BloodTypeDto create(BloodTypeDto dto);
    List<BloodTypeDto> getAll();
    BloodTypeDto getById(Long id);
    BloodTypeDto update(Long id, BloodTypeDto dto);
    void delete(Long id);
}

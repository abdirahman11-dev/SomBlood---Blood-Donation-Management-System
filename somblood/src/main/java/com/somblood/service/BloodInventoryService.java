package com.somblood.service;

import com.somblood.dto.BloodInventoryDto;

import java.util.List;

public interface BloodInventoryService {
    BloodInventoryDto upsert(BloodInventoryDto dto);
    List<BloodInventoryDto> getByHospital(Long hospitalId);
}

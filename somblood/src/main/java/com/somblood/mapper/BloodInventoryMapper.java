package com.somblood.mapper;

import com.somblood.dto.BloodInventoryDto;
import com.somblood.entity.BloodInventory;

public class BloodInventoryMapper {

    public static BloodInventoryDto toDto(BloodInventory inventory) {
        return BloodInventoryDto.builder()
                .id(inventory.getId())
                .hospitalId(inventory.getHospital().getId())
                .bloodTypeId(inventory.getBloodType().getId())
                .bloodType(inventory.getBloodType().getType())
                .availableUnits(inventory.getAvailableUnits())
                .lastUpdated(inventory.getLastUpdated())
                .build();
    }
}
